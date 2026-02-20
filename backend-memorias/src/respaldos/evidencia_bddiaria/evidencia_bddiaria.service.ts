import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateEvidenciaBDDiariaDto } from './dto/create-evidencia_bddiaria.dto';
import { UpdateEvidenciaBDDiariaDto } from './dto/update-evidencia_bddiaria.dto';
import { EvidenciaBDDiaria } from './entities/evidencia_bddiaria.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class EvidenciaBDDiariaService {
  constructor(
    @InjectRepository(EvidenciaBDDiaria)
    private readonly repo: Repository<EvidenciaBDDiaria>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  async create(
    dto: CreateEvidenciaBDDiariaDto,
    files: { manual?: Express.Multer.File[] },
  ) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Fecha_actualizacion: dto.Fecha_actualizacion,
      Version_actual: 1,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};

    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_evid: 'DESC' },
    });
  }

  async findOne(Id_evid: number) {
    const evi = await this.repo.findOne({
      where: { Id_evid },
      relations: ['sucursal'],
    });

    if (!evi) throw new NotFoundException(`Evidencia ${Id_evid} no existe`);
    return evi;
  }

  async update(
    id: number,
    dto: UpdateEvidenciaBDDiariaDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const evi = await this.findOne(id);

    if (dto.Nombre !== undefined) evi.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) evi.Tipo = dto.Tipo;
    if (dto.Fecha_actualizacion !== undefined)
      evi.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      evi.sucursal = sucursal;
      evi.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (evi.ManualPath && fs.existsSync(evi.ManualPath)) {
        fs.unlinkSync(evi.ManualPath);
      }
      evi.Manual = fs.readFileSync(files.manual[0].path);
      evi.ManualPath = files.manual[0].path;
    }

    return this.repo.save(evi);
  }

  async remove(id: number) {
    const evi = await this.findOne(id);

    if (evi.ManualPath && fs.existsSync(evi.ManualPath)) {
      fs.unlinkSync(evi.ManualPath);
    }

    await this.repo.remove(evi);
    return { message: 'Evidencia eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const evi = await this.repo.findOne({ where: { Id_evid: id } });
    if (!evi || !evi.Manual)
      throw new NotFoundException('Manual no encontrado');
    return evi.Manual;
  }
}
