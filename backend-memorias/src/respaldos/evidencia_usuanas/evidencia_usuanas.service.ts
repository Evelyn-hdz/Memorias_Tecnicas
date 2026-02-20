import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateEvidenciaUsuanasDto } from './dto/create-evidencia_usuana.dto';
import { UpdateEvidenciaUsuanasDto } from './dto/update-evidencia_usuana.dto';
import { EvidenciaUsuanas } from './entities/evidencia_usuana.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class EvidenciaUsuanasService {
  constructor(
    @InjectRepository(EvidenciaUsuanas)
    private readonly repo: Repository<EvidenciaUsuanas>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateEvidenciaUsuanasDto,
    files: {
      manual?: Express.Multer.File[];
    },
  ) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const today = new Date();
    const fechaDto = dto.Fecha_actualizacion
      ? new Date(dto.Fecha_actualizacion)
      : today;

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      Fecha_actualizacion:
        files?.manual || dto.Fecha_actualizacion
          ? fechaDto.toISOString().slice(0, 10)
          : null,

      sucursal: sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_evidusnas: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_evidusnas: number) {
    const row = await this.repo.findOne({
      where: { Id_evidusnas },
      relations: ['sucursal'],
    });
    if (!row) {
      throw new NotFoundException(
        `Evidencia_usuanas ${Id_evidusnas} no existe`,
      );
    }
    return row;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateEvidenciaUsuanasDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const row = await this.findOne(id);

    if (dto.Nombre !== undefined) row.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) row.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      row.Version_actual = dto.Version_actual;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      row.sucursal = sucursal;
      row.sucursal_id = sucursal.id;
    }

    // Si suben un nuevo manual: borra el anterior del disco, actualiza binario y path, sube versión y fecha.
    if (files?.manual?.[0]) {
      if (row.ManualPath && fs.existsSync(row.ManualPath)) {
        fs.unlinkSync(row.ManualPath);
      }
      row.Manual = fs.readFileSync(files.manual[0].path);
      row.ManualPath = files.manual[0].path;
      row.Version_actual = (row.Version_actual ?? 1) + 1;
      row.Fecha_actualizacion = new Date().toISOString().slice(0, 10);
    } else if (dto.Fecha_actualizacion !== undefined) {
      row.Fecha_actualizacion = new Date(dto.Fecha_actualizacion)
        .toISOString()
        .slice(0, 10);
    }

    return this.repo.save(row);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const row = await this.findOne(id);

    if (row.ManualPath && fs.existsSync(row.ManualPath)) {
      fs.unlinkSync(row.ManualPath);
    }
    await this.repo.remove(row);
    return { message: 'Evidencia Usuanas eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const row = await this.repo.findOne({ where: { Id_evidusnas: id } });
    if (!row || !row.Manual)
      throw new NotFoundException('Manual no encontrado');
    return row.Manual;
  }
}
