// src/documentacion/evidenciaabc/evidenciaabc.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { EvidenciaABC } from './entities/evidenciaabc.entity';
import { CreateEvidenciaABCDto } from './dto/create-evidenciaabc.dto';
import { UpdateEvidenciaABCDto } from './dto/update-evidenciaabc.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class EvidenciaABCService {
  constructor(
    @InjectRepository(EvidenciaABC)
    private readonly repo: Repository<EvidenciaABC>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateEvidenciaABCDto,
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
      Version_actual: dto.Version_actual ?? 1,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      // Fecha_actualizacion: se pone por default en DB, y aquí la reforzamos:
      Fecha_actualizacion: new Date().toISOString().slice(0, 10),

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
      order: { Id_ABC: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_ABC: number) {
    const ev = await this.repo.findOne({
      where: { Id_ABC },
      relations: ['sucursal'],
    });
    if (!ev) throw new NotFoundException(`EvidenciaABC ${Id_ABC} no existe`);
    return ev;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateEvidenciaABCDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const ev = await this.findOne(id);

    if (dto.Nombre !== undefined) ev.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) ev.Tipo = dto.Tipo;

    if (dto.Version_actual !== undefined) {
      // Si lo mandas por DTO, se respeta (modo manual)
      ev.Version_actual = dto.Version_actual;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      ev.sucursal = sucursal;
      ev.sucursal_id = sucursal.id;
    }

    // Si se sube un nuevo manual, borrar el archivo anterior, guardar el nuevo y aumentar versión automáticamente
    if (files?.manual?.[0]) {
      if (ev.ManualPath && fs.existsSync(ev.ManualPath)) {
        fs.unlinkSync(ev.ManualPath);
      }
      ev.Manual = fs.readFileSync(files.manual[0].path);
      ev.ManualPath = files.manual[0].path;

      // Si no forzaste Version_actual por DTO, incrementa automáticamente:
      if (dto.Version_actual === undefined) {
        ev.Version_actual = (ev.Version_actual ?? 0) + 1;
      }
    }

    // Actualiza fecha
    ev.Fecha_actualizacion = new Date().toISOString().slice(0, 10);

    return this.repo.save(ev);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const ev = await this.findOne(id);

    if (ev.ManualPath && fs.existsSync(ev.ManualPath)) {
      fs.unlinkSync(ev.ManualPath);
    }

    await this.repo.remove(ev);
    return { message: 'EvidenciaABC eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const ev = await this.repo.findOne({ where: { Id_ABC: id } });
    if (!ev || !ev.Manual) throw new NotFoundException('Manual no encontrado');
    return ev.Manual;
  }
}
