// src/telecomunicaciones/diag_troc/diag_troc.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { DiagramaTronConmutador } from './entities/diag_troc.entity';
import { CreateDiagTrocDto } from './dto/create-diag_troc.dto';
import { UpdateDiagTrocDto } from './dto/update-diag_troc.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class DiagTrocService {
  constructor(
    @InjectRepository(DiagramaTronConmutador)
    private readonly repo: Repository<DiagramaTronConmutador>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateDiagTrocDto,
    file?: { manual?: Express.Multer.File[] },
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

      Manual: file?.manual ? fs.readFileSync(file.manual[0].path) : null,
      ManualPath: file?.manual ? file.manual[0].path : null,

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
      order: { Id_DTC: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_DTC: number) {
    const dtc = await this.repo.findOne({
      where: { Id_DTC },
      relations: ['sucursal'],
    });

    if (!dtc) throw new NotFoundException(`DTC ${Id_DTC} no existe`);
    return dtc;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateDiagTrocDto,
    file?: { manual?: Express.Multer.File[] },
  ) {
    const dtc = await this.findOne(id);

    if (dto.Nombre !== undefined) dtc.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) dtc.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      dtc.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined) {
      dtc.Fecha_actualizacion = dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : null;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });

      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      dtc.sucursal = sucursal;
      dtc.sucursal_id = sucursal.id;
    }

    if (file?.manual?.[0]) {
      if (dtc.ManualPath && fs.existsSync(dtc.ManualPath)) {
        fs.unlinkSync(dtc.ManualPath);
      }
      dtc.Manual = fs.readFileSync(file.manual[0].path);
      dtc.ManualPath = file.manual[0].path;
    }

    return this.repo.save(dtc);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const dtc = await this.findOne(id);

    if (dtc.ManualPath && fs.existsSync(dtc.ManualPath)) {
      fs.unlinkSync(dtc.ManualPath);
    }

    await this.repo.remove(dtc);
    return { message: 'Diagrama Tron Conmutador eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const dtc = await this.repo.findOne({ where: { Id_DTC: id } });
    if (!dtc || !dtc.Manual)
      throw new NotFoundException('Manual no encontrado');
    return dtc.Manual;
  }
}
