// src/telecomunicaciones/ficha_enlaces/ficha_enlaces.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateFichaEnlaceDto } from './dto/create-ficha-enlace.dto';
import { UpdateFichaEnlaceDto } from './dto/update-ficha-enlace.dto';
import { FichaEnlace } from './entities/ficha-enlace.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FichaEnlacesService {
  constructor(
    @InjectRepository(FichaEnlace)
    private readonly repo: Repository<FichaEnlace>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFichaEnlaceDto,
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

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion: dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : null,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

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
      order: { Id_FichaEI: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FichaEI: number) {
    const row = await this.repo.findOne({
      where: { Id_FichaEI },
      relations: ['sucursal'],
    });

    if (!row) throw new NotFoundException(`Ficha ${Id_FichaEI} no existe`);
    return row;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFichaEnlaceDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const row = await this.findOne(id);

    if (dto.Nombre !== undefined) row.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) row.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      row.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined) {
      row.Fecha_actualizacion = dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : null;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      row.sucursal = sucursal;
      row.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (row.ManualPath && fs.existsSync(row.ManualPath)) {
        fs.unlinkSync(row.ManualPath);
      }
      row.Manual = fs.readFileSync(files.manual[0].path);
      row.ManualPath = files.manual[0].path;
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
    return { message: 'Ficha de Enlace eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const row = await this.repo.findOne({ where: { Id_FichaEI: id } });
    if (!row || !row.Manual)
      throw new NotFoundException('Manual no encontrado');
    return row.Manual;
  }
}
