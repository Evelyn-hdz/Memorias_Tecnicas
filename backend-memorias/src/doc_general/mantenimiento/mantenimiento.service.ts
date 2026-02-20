// src/telecomunicaciones/mantenimiento/mantenimiento.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateMantenimientoDto } from './dto/create-mantenimiento.dto';
import { UpdateMantenimientoDto } from './dto/update-mantenimiento.dto';
import { MantenimientoEntity } from './entities/mantenimiento.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MantenimientoService {
  constructor(
    @InjectRepository(MantenimientoEntity)
    private readonly repo: Repository<MantenimientoEntity>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateMantenimientoDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      nombre: dto.Nombre_mant,
      descripcion: dto.Descripcion ?? null,
      versionActual: 1,
      fechaActualizacion: new Date(),

      manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      manualPath: files?.manual ? files.manual[0].path : null,

      sucursal,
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
      order: { id: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const mant = await this.repo.findOne({
      where: { id },
      relations: ['sucursal'],
    });
    if (!mant) throw new NotFoundException(`Mantenimiento ${id} no existe`);
    return mant;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateMantenimientoDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const mant = await this.findOne(id);

    if (dto.Nombre_mant !== undefined) mant.nombre = dto.Nombre_mant;
    if (dto.Descripcion !== undefined)
      mant.descripcion = dto.Descripcion ?? null;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      mant.sucursal = sucursal;
      mant.sucursal_id = sucursal.id;
    }

    // Si suben un nuevo manual => version++ y fechaActualizacion = ahora
    if (files?.manual?.[0]) {
      if (mant.manualPath && fs.existsSync(mant.manualPath)) {
        fs.unlinkSync(mant.manualPath);
      }
      mant.manual = fs.readFileSync(files.manual[0].path);
      mant.manualPath = files.manual[0].path;

      mant.versionActual = (mant.versionActual ?? 0) + 1;
      mant.fechaActualizacion = new Date();
    }

    return this.repo.save(mant);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const mant = await this.findOne(id);

    if (mant.manualPath && fs.existsSync(mant.manualPath)) {
      fs.unlinkSync(mant.manualPath);
    }

    await this.repo.remove(mant);
    return { message: 'Mantenimiento eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const mant = await this.repo.findOne({ where: { id } });
    if (!mant || !mant.manual)
      throw new NotFoundException('Manual no encontrado');
    return mant.manual;
  }
}
