// src/telecomunicaciones/evidencia_bdexterna/evidencia_bdexterna.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateEvidenciaBdExternaDto } from './dto/create-evidencia_bdexterna.dto';
import { UpdateEvidenciaBdExternaDto } from './dto/update-evidencia_bdexterna.dto';
import { EvidenciaBdExterna } from './entities/evidencia_bdexterna.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class EvidenciaBdExternaService {
  constructor(
    @InjectRepository(EvidenciaBdExterna)
    private readonly repo: Repository<EvidenciaBdExterna>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateEvidenciaBdExternaDto,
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
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion:
        dto.Fecha_actualizacion ?? new Date().toISOString().slice(0, 10),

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
      order: { Id_evidext: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_evidext: number) {
    const ev = await this.repo.findOne({
      where: { Id_evidext },
      relations: ['sucursal'],
    });
    if (!ev) throw new NotFoundException(`Evidencia ${Id_evidext} no existe`);
    return ev;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateEvidenciaBdExternaDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const ev = await this.findOne(id);

    if (dto.Nombre !== undefined) ev.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) ev.Tipo = dto.Tipo;

    // Manejo de sucursal
    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      ev.sucursal = sucursal;
      ev.sucursal_id = sucursal.id;
    }

    // Si se sube un nuevo manual, se incrementa la versión y se actualiza la fecha
    if (files?.manual?.[0]) {
      if (ev.ManualPath && fs.existsSync(ev.ManualPath)) {
        fs.unlinkSync(ev.ManualPath);
      }
      ev.Manual = fs.readFileSync(files.manual[0].path);
      ev.ManualPath = files.manual[0].path;

      ev.Version_actual = (ev.Version_actual ?? 1) + 1;
      ev.Fecha_actualizacion = new Date().toISOString().slice(0, 10);
    } else if (dto.Version_actual !== undefined) {
      // Permitir setear manualmente la versión si no se subió archivo
      ev.Version_actual = dto.Version_actual;
    }

    if (dto.Fecha_actualizacion !== undefined) {
      ev.Fecha_actualizacion = dto.Fecha_actualizacion;
    }

    return this.repo.save(ev);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const ev = await this.findOne(id);

    if (ev.ManualPath && fs.existsSync(ev.ManualPath)) {
      fs.unlinkSync(ev.ManualPath);
    }
    await this.repo.remove(ev);
    return { message: 'Evidencia eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const ev = await this.repo.findOne({ where: { Id_evidext: id } });
    if (!ev || !ev.Manual) throw new NotFoundException('Manual no encontrado');
    return ev.Manual;
  }
}
