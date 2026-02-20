// src/mantenimiento_prev/mantenimiento_prev.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { MantenimientoPrev } from './entities/mantenimientoprev.entity';
import { CreateMantenimientoPrevDto } from './dto/create-mantenimientoprev.dto';
import { UpdateMantenimientoPrevDto } from './dto/update-mantenimientoprev.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MantenimientoPrevService {
  constructor(
    @InjectRepository(MantenimientoPrev)
    private readonly repo: Repository<MantenimientoPrev>,
    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateMantenimientoPrevDto,
    files?: { manual?: Express.Multer.File[] },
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
      NombreMP: dto.NombreMP,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion: dto.Fecha_actualizacion ?? null,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal,
      sucursal_id: dto.sucursal_id ?? null,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_MantenimientoPrev: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { Id_MantenimientoPrev: id },
      relations: ['sucursal'],
    });
    if (!item) {
      throw new NotFoundException(`MantenimientoPrev ${id} no existe`);
    }
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateMantenimientoPrevDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const mp = await this.findOne(id);

    if (dto.NombreMP !== undefined) mp.NombreMP = dto.NombreMP;
    if (dto.Tipo !== undefined) mp.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      mp.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      mp.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      mp.sucursal = sucursal;
      mp.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (mp.ManualPath && fs.existsSync(mp.ManualPath)) {
        fs.unlinkSync(mp.ManualPath);
      }
      mp.Manual = fs.readFileSync(files.manual[0].path);
      mp.ManualPath = files.manual[0].path;
    }

    return this.repo.save(mp);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const mp = await this.findOne(id);

    if (mp.ManualPath && fs.existsSync(mp.ManualPath)) {
      fs.unlinkSync(mp.ManualPath);
    }

    await this.repo.remove(mp);
    return { message: 'MantenimientoPrev eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const mp = await this.repo.findOne({ where: { Id_MantenimientoPrev: id } });
    if (!mp || !mp.Manual) {
      throw new NotFoundException('Manual no encontrado');
    }
    return mp.Manual;
  }
}
