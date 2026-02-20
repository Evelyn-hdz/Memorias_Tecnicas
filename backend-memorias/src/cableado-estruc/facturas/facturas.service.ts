// src/telecomunicaciones/facturas/facturas.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { Factura } from './entities/factura.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FacturasService {
  constructor(
    @InjectRepository(Factura)
    private readonly repo: Repository<Factura>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateFacturaDto, file?: Express.Multer.File) {
    // Acepta null para que haga match con el tipo de retorno de findOne (Sucursal | null)
    let sucursal: Sucursal | null = null;

    if (dto.sucursal_id != null) {
      sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
    }

    const nowISO = new Date().toISOString().substring(0, 10); // yyyy-mm-dd
    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion: dto.Fecha_actualizacion ?? nowISO,

      Manual: file ? fs.readFileSync(file.path) : null,
      ManualPath: file ? file.path : null,

      // Asignación de FK (id) y relación (objeto)
      sucursal: sucursal ?? undefined,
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
      order: { Id_FactCon: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FactCon: number) {
    const fac = await this.repo.findOne({
      where: { Id_FactCon },
      relations: ['sucursal'],
    });
    if (!fac) {
      throw new NotFoundException(`Factura ${Id_FactCon} no existe`);
    }
    return fac;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateFacturaDto, file?: Express.Multer.File) {
    const fac = await this.findOne(id);

    if (dto.Nombre !== undefined) fac.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) fac.Tipo = dto.Tipo;

    // Manejo de cambio de sucursal
    if (dto.sucursal_id !== undefined) {
      const suc = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!suc) throw new NotFoundException('Sucursal no encontrada');
      fac.sucursal = suc;
      fac.sucursal_id = suc.id;
    }

    // Si subes un nuevo manual
    if (file) {
      // Borrar archivo anterior si existe
      if (fac.ManualPath && fs.existsSync(fac.ManualPath)) {
        try {
          fs.unlinkSync(fac.ManualPath);
        } catch {
          // Si falla el borrado físico, continuamos sin romper la transacción
        }
      }
      fac.Manual = fs.readFileSync(file.path);
      fac.ManualPath = file.path;

      // Si no envías versión explícita, la incrementamos
      if (dto.Version_actual === undefined) {
        fac.Version_actual = (fac.Version_actual ?? 1) + 1;
      }
      // Si no envías fecha explícita, la actualizamos a hoy
      if (dto.Fecha_actualizacion === undefined) {
        fac.Fecha_actualizacion = new Date().toISOString().substring(0, 10);
      }
    }

    // Respetar valores explícitos si vinieron en el DTO
    if (dto.Version_actual !== undefined) {
      fac.Version_actual = dto.Version_actual;
    }
    if (dto.Fecha_actualizacion !== undefined) {
      fac.Fecha_actualizacion = dto.Fecha_actualizacion;
    }

    return this.repo.save(fac);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const fac = await this.findOne(id);

    if (fac.ManualPath && fs.existsSync(fac.ManualPath)) {
      try {
        fs.unlinkSync(fac.ManualPath);
      } catch {
        // Ignoramos error de borrado físico para no impedir el borrado lógico
      }
    }

    await this.repo.remove(fac);
    return { message: 'Factura eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const fac = await this.repo.findOne({ where: { Id_FactCon: id } });
    if (!fac || !fac.Manual) {
      throw new NotFoundException('Manual no encontrado');
    }
    return fac.Manual;
  }
}
