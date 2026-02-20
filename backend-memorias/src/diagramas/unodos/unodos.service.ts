// src/telecomunicaciones/unodos/unodos.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateUnodosDto } from './dto/create-unodo.dto';
import { UpdateUnodosDto } from './dto/update-unodo.dto';
import { Unodos } from './entities/unodo.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class UnodosService {
  constructor(
    @InjectRepository(Unodos)
    private readonly repo: Repository<Unodos>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateUnodosDto,
    files: {
      manual?: Express.Multer.File[];
    },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const now = new Date();

    const entity = this.repo.create({
      Nombre_unodos: dto.Nombre_unodos,
      Descripcion: dto.Descripcion ?? null,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion: dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : now,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal_id: dto.sucursal_id,
      sucursal: sucursal,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_unodos: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_unodos: number) {
    const item = await this.repo.findOne({
      where: { Id_unodos },
      relations: ['sucursal'],
    });
    if (!item) throw new NotFoundException(`Unodos ${Id_unodos} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateUnodosDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const item = await this.findOne(id);

    if (dto.Nombre_unodos !== undefined) item.Nombre_unodos = dto.Nombre_unodos;
    if (dto.Descripcion !== undefined) item.Descripcion = dto.Descripcion;
    if (dto.Version_actual !== undefined)
      item.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined) {
      item.Fecha_actualizacion = new Date(dto.Fecha_actualizacion);
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      item.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (item.ManualPath && fs.existsSync(item.ManualPath)) {
        fs.unlinkSync(item.ManualPath);
      }
      item.Manual = fs.readFileSync(files.manual[0].path);
      item.ManualPath = files.manual[0].path;
    }

    return this.repo.save(item);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const item = await this.findOne(id);

    if (item.ManualPath && fs.existsSync(item.ManualPath)) {
      fs.unlinkSync(item.ManualPath);
    }

    await this.repo.remove(item);
    return { message: 'Unodos eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_unodos: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
