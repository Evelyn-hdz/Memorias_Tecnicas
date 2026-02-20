// src/telecomunicaciones/helpdesk/helpdesk.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { Helpdesk } from './entities/helpdesk.entity';
import { CreateHelpdeskDto } from './dto/create-helpdesk.dto';
import { UpdateHelpdeskDto } from './dto/update-helpdesk.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class HelpdeskService {
  constructor(
    @InjectRepository(Helpdesk)
    private readonly repo: Repository<Helpdesk>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateHelpdeskDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      Nombre_helpdesk: dto.Nombre_helpdesk,
      Observaciones: dto.Observaciones ?? null,
      Version_actual: dto.Version_actual,
      Fecha_actualizacion: new Date(dto.Fecha_actualizacion),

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
      order: { Id_helpdesk: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_helpdesk: number) {
    const item = await this.repo.findOne({
      where: { Id_helpdesk },
      relations: ['sucursal'],
    });
    if (!item) throw new NotFoundException(`Helpdesk ${Id_helpdesk} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateHelpdeskDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const item = await this.findOne(id);

    if (dto.Nombre_helpdesk !== undefined)
      item.Nombre_helpdesk = dto.Nombre_helpdesk;
    if (dto.Observaciones !== undefined) item.Observaciones = dto.Observaciones;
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
    return { message: 'Helpdesk eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_helpdesk: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
