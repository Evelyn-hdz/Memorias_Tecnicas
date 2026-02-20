// src/telecomunicaciones/garantia_servidor_ad/garantia_servidor_ad.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateGarantiaServidorAdDto } from './dto/create-garantia.dto';
import { UpdateGarantiaServidorAdDto } from './dto/update-garantia.dto';
import { GarantiaServidorAd } from './entities/garantia.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class GarantiaServidorAdService {
  constructor(
    @InjectRepository(GarantiaServidorAd)
    private readonly repo: Repository<GarantiaServidorAd>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateGarantiaServidorAdDto,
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

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion: dto.Fecha_actualizacion ?? null,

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
      order: { Id_GaranSAD: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_GaranSAD: number) {
    const g = await this.repo.findOne({
      where: { Id_GaranSAD },
      relations: ['sucursal'],
    });

    if (!g) throw new NotFoundException(`Garantía ${Id_GaranSAD} no existe`);
    return g;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateGarantiaServidorAdDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const g = await this.findOne(id);

    if (dto.Nombre !== undefined) g.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) g.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined) g.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      g.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });

      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      g.sucursal = sucursal;
      g.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (g.ManualPath && fs.existsSync(g.ManualPath)) {
        fs.unlinkSync(g.ManualPath);
      }
      g.Manual = fs.readFileSync(files.manual[0].path);
      g.ManualPath = files.manual[0].path;
    }

    return this.repo.save(g);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const g = await this.findOne(id);

    if (g.ManualPath && fs.existsSync(g.ManualPath)) {
      fs.unlinkSync(g.ManualPath);
    }

    await this.repo.remove(g);
    return { message: 'Garantía Servidor AD eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const g = await this.repo.findOne({ where: { Id_GaranSAD: id } });
    if (!g || !g.Manual) throw new NotFoundException('Manual no encontrado');
    return g.Manual;
  }
}
