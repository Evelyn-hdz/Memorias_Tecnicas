// src/telecomunicaciones/diagramas-troncales/diagramas_troncales.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateDiagramasTroncalesDto } from './dto/create-diagramas-de-troncale.dto';
import { UpdateDiagramasTroncalesDto } from './dto/update-diagramas-de-troncale.dto';
import { DiagramasTroncales } from './entities/diagramas-de-troncale.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class DiagramasTroncalesService {
  constructor(
    @InjectRepository(DiagramasTroncales)
    private readonly repo: Repository<DiagramasTroncales>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateDiagramasTroncalesDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      NombreTroc: dto.NombreTroc,
      Tipo: dto.Tipo ?? null,

      // Valores por defecto (también están en DB):
      Version_actual: 1,
      // Fecha_actualizacion lo llena la DB con GETDATE()

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal_id: dto.sucursal_id,
      sucursal,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_Tronc: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Tronc: number) {
    const item = await this.repo.findOne({
      where: { Id_Tronc },
      relations: ['sucursal'],
    });
    if (!item) throw new NotFoundException(`Diagrama ${Id_Tronc} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateDiagramasTroncalesDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const item = await this.findOne(id);

    if (dto.NombreTroc !== undefined) item.NombreTroc = dto.NombreTroc;
    if (dto.Tipo !== undefined) item.Tipo = dto.Tipo;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      item.sucursal_id = sucursal.id;
    }

    let manualReemplazado = false;
    if (files?.manual?.[0]) {
      if (item.ManualPath && fs.existsSync(item.ManualPath)) {
        fs.unlinkSync(item.ManualPath);
      }
      item.Manual = fs.readFileSync(files.manual[0].path);
      item.ManualPath = files.manual[0].path;
      manualReemplazado = true;
    }

    // Reglas de versionado y fecha
    if (manualReemplazado) {
      item.Version_actual = (item.Version_actual ?? 1) + 1;
    }
    item.Fecha_actualizacion = new Date();

    return this.repo.save(item);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const item = await this.findOne(id);

    if (item.ManualPath && fs.existsSync(item.ManualPath)) {
      fs.unlinkSync(item.ManualPath);
    }
    await this.repo.remove(item);
    return { message: 'Diagrama de Troncales eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_Tronc: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
