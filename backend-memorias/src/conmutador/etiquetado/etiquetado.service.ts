import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateEtiquetadoDto } from './dto/create-etiquetado.dto';
import { UpdateEtiquetadoDto } from './dto/update-etiquetado.dto';
import { Etiquetado } from './entities/etiquetado.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class EtiquetadoService {
  constructor(
    @InjectRepository(Etiquetado)
    private readonly repo: Repository<Etiquetado>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateEtiquetadoDto,
    files?: {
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

    // Defaults: Version_actual (1) y Fecha_actualizacion (hoy) si no vienen
    const hoy = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion: dto.Fecha_actualizacion ?? hoy,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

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
      order: { Id_ERyPC: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_ERyPC: number) {
    const et = await this.repo.findOne({
      where: { Id_ERyPC },
      relations: ['sucursal'],
    });

    if (!et) throw new NotFoundException(`Registro ${Id_ERyPC} no existe`);
    return et;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateEtiquetadoDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const et = await this.findOne(id);

    if (dto.Nombre !== undefined) et.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) et.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      et.Version_actual = dto.Version_actual; // se puede forzar desde UI si quieres
    if (dto.Fecha_actualizacion !== undefined)
      et.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      et.sucursal = sucursal;
      et.sucursal_id = sucursal.id;
    }

    // Si se sube un nuevo manual: reemplaza archivo, incrementa versión y actualiza fecha
    if (files?.manual?.[0]) {
      if (et.ManualPath && fs.existsSync(et.ManualPath)) {
        fs.unlinkSync(et.ManualPath);
      }
      et.Manual = fs.readFileSync(files.manual[0].path);
      et.ManualPath = files.manual[0].path;

      // Auto incremento de versión + fecha actual si no se forzó via DTO
      if (dto.Version_actual === undefined) {
        et.Version_actual = (et.Version_actual ?? 1) + 1;
      }
      const hoy = new Date().toISOString().slice(0, 10);
      if (dto.Fecha_actualizacion === undefined) {
        et.Fecha_actualizacion = hoy;
      }
    }

    return this.repo.save(et);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const et = await this.findOne(id);

    if (et.ManualPath && fs.existsSync(et.ManualPath)) {
      fs.unlinkSync(et.ManualPath);
    }

    await this.repo.remove(et);
    return { message: 'Registro eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const et = await this.repo.findOne({ where: { Id_ERyPC: id } });
    if (!et || !et.Manual) throw new NotFoundException('Manual no encontrado');
    return et.Manual;
  }
}
