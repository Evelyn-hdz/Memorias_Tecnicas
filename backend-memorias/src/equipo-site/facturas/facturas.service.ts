// src/telecomunicaciones/facturas_cableado_estruc/facturas_cableado_estruc.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { FacturasCableadoEstruc } from './entities/factura.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';
import { CreateFacturasCableadoEstrucDto } from './dto/create-factura.dto';
import { UpdateFacturasCableadoEstrucDto } from './dto/update-factura.dto';

@Injectable()
export class FacturasCableadoEstrucService {
  constructor(
    @InjectRepository(FacturasCableadoEstruc)
    private readonly repo: Repository<FacturasCableadoEstruc>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  private todayISO(): string {
    // yyyy-mm-dd
    return new Date().toISOString().slice(0, 10);
  }

  /* -------- CREATE -------- */
  async create(
    dto: CreateFacturasCableadoEstrucDto,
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
      Version_actual: 1,
      Fecha_actualizacion: dto.Fecha_actualizacion ?? this.todayISO(),

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL OPCIONAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_FactCE: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FactCE: number) {
    const f = await this.repo.findOne({
      where: { Id_FactCE },
      relations: ['sucursal'],
    });
    if (!f) throw new NotFoundException(`Factura ${Id_FactCE} no existe`);
    return f;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFacturasCableadoEstrucDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const f = await this.findOne(id);

    if (dto.Nombre !== undefined) f.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) f.Tipo = dto.Tipo;

    if (dto.sucursal_id !== undefined) {
      const suc = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!suc) throw new NotFoundException('Sucursal no encontrada');
      f.sucursal = suc;
      f.sucursal_id = suc.id;
    }

    // Si suben nuevo manual, lo sustituimos, incrementamos versión y fecha
    if (files?.manual?.[0]) {
      if (f.ManualPath && fs.existsSync(f.ManualPath)) {
        fs.unlinkSync(f.ManualPath);
      }
      f.Manual = fs.readFileSync(files.manual[0].path);
      f.ManualPath = files.manual[0].path;
      f.Version_actual = (f.Version_actual ?? 1) + 1;
      f.Fecha_actualizacion = this.todayISO();
    }

    // Permitir actualizar manualmente la versión o fecha si se mandan explícitas
    if (dto.Version_actual !== undefined) f.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      f.Fecha_actualizacion = dto.Fecha_actualizacion;

    return this.repo.save(f);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const f = await this.findOne(id);

    if (f.ManualPath && fs.existsSync(f.ManualPath)) {
      fs.unlinkSync(f.ManualPath);
    }

    await this.repo.remove(f);
    return { message: 'Factura eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const f = await this.repo.findOne({ where: { Id_FactCE: id } });
    if (!f || !f.Manual) throw new NotFoundException('Manual no encontrado');
    return f.Manual;
  }
}
