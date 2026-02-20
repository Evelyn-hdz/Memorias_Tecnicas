// src/telecomunicaciones/facturas_switch/facturas_switch.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateFacturasSwitchDto } from './dto/create-factura.dto';
import { UpdateFacturasSwitchDto } from './dto/update-factura.dto';
import { FacturasSwitch } from './entities/factura.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FacturasSwitchService {
  constructor(
    @InjectRepository(FacturasSwitch)
    private readonly repo: Repository<FacturasSwitch>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFacturasSwitchDto,
    files: {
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

    const nowIsoDate = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      Fecha_actualizacion:
        dto.Fecha_actualizacion ?? (files?.manual ? nowIsoDate : null),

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
      order: { Id_FactSw: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FactSw: number) {
    const item = await this.repo.findOne({
      where: { Id_FactSw },
      relations: ['sucursal'],
    });

    if (!item)
      throw new NotFoundException(`FacturaSwitch ${Id_FactSw} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFacturasSwitchDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const item = await this.findOne(id);

    if (dto.Nombre !== undefined) item.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) item.Tipo = dto.Tipo;

    // Si el cliente manda Version_actual explícitamente, lo respeta
    if (dto.Version_actual !== undefined) {
      item.Version_actual = dto.Version_actual;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      item.sucursal_id = sucursal.id;
    }

    // Si se sube un nuevo manual, se reemplaza el archivo, se incrementa versión (si no la mandan)
    if (files?.manual?.[0]) {
      if (item.ManualPath && fs.existsSync(item.ManualPath)) {
        fs.unlinkSync(item.ManualPath);
      }
      item.Manual = fs.readFileSync(files.manual[0].path);
      item.ManualPath = files.manual[0].path;

      if (dto.Version_actual === undefined) {
        item.Version_actual = (item.Version_actual ?? 1) + 1;
      }

      item.Fecha_actualizacion =
        dto.Fecha_actualizacion ?? new Date().toISOString().slice(0, 10);
    } else if (dto.Fecha_actualizacion !== undefined) {
      item.Fecha_actualizacion = dto.Fecha_actualizacion;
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
    return { message: 'FacturaSwitch eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_FactSw: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
