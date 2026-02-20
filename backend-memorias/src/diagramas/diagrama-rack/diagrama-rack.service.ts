// src/telecomunicaciones/diagrama_rack/diagrama_rack.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateDiagramaRackDto } from './dto/create-diagrama-rack.dto';
import { UpdateDiagramaRackDto } from './dto/update-diagrama-rack.dto';
import { DiagramaRackEntity } from './entities/diagrama-rack.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class DiagramaRackService {
  constructor(
    @InjectRepository(DiagramaRackEntity)
    private readonly repo: Repository<DiagramaRackEntity>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateDiagramaRackDto,
    files: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const now = new Date();

    const entity = this.repo.create({
      nombre: dto.Nombre_diagrama,
      descripcion: dto.Descripcion ?? null,
      versionActual: 1,
      fechaActualizacion: now,
      manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      manualPath: files?.manual ? files.manual[0].path : null,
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
      order: { id: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { id },
      relations: ['sucursal'],
    });
    if (!item) throw new NotFoundException(`DiagramaRack ${id} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateDiagramaRackDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const diagrama = await this.findOne(id);

    let changed = false;

    if (dto.Nombre_diagrama !== undefined) {
      diagrama.nombre = dto.Nombre_diagrama;
      changed = true;
    }
    if (dto.Descripcion !== undefined) {
      diagrama.descripcion = dto.Descripcion ?? null;
      changed = true;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      diagrama.sucursal = sucursal;
      diagrama.sucursal_id = sucursal.id;
      changed = true;
    }

    if (files?.manual?.[0]) {
      if (diagrama.manualPath && fs.existsSync(diagrama.manualPath)) {
        fs.unlinkSync(diagrama.manualPath);
      }
      diagrama.manual = fs.readFileSync(files.manual[0].path);
      diagrama.manualPath = files.manual[0].path;
      changed = true;
    }

    if (changed) {
      diagrama.versionActual = (diagrama.versionActual ?? 1) + 1;
      diagrama.fechaActualizacion = new Date();
    }

    return this.repo.save(diagrama);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const diagrama = await this.findOne(id);

    if (diagrama.manualPath && fs.existsSync(diagrama.manualPath)) {
      fs.unlinkSync(diagrama.manualPath);
    }

    await this.repo.remove(diagrama);
    return { message: 'Diagrama de rack eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { id } });
    if (!item || !item.manual)
      throw new NotFoundException('Manual no encontrado');
    return item.manual;
  }
}
