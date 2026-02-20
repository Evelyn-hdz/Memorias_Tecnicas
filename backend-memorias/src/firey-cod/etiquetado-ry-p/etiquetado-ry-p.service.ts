// src/telecomunicaciones/etiquetado-r-yp/etiquetado-r-yp.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { EtiquetadoRyP } from './entities/etiquetado-ry-p.entity';
import { CreateEtiquetadoRyPDto } from './dto/create-etiquetado-ry-p.dto';
import { UpdateEtiquetadoRyPDto } from './dto/update-etiquetado-ry-p.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class EtiquetadoRyPService {
  constructor(
    @InjectRepository(EtiquetadoRyP)
    private readonly repo: Repository<EtiquetadoRyP>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  private async ensureSucursal(id: number): Promise<Sucursal> {
    const suc = await this.sucursalRepo.findOne({ where: { id } });
    if (!suc) throw new NotFoundException('Sucursal no encontrada');
    return suc;
  }

  /* -------- CREATE -------- */
  async create(
    dto: CreateEtiquetadoRyPDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.ensureSucursal(dto.sucursal_id);

    const entity = this.repo.create({
      nombre: dto.Nombre_etiquetado,
      descripcion: dto.Descripcion ?? null,
      versionActual: 1,
      fechaActualizacion: new Date(),

      manual: files?.manual?.[0] ? fs.readFileSync(files.manual[0].path) : null,
      manualPath: files?.manual?.[0] ? files.manual[0].path : null,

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
    if (!item) throw new NotFoundException(`Etiquetado RyP ${id} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateEtiquetadoRyPDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const item = await this.findOne(id);
    let changed = false;

    if (
      dto.Nombre_etiquetado !== undefined &&
      dto.Nombre_etiquetado !== item.nombre
    ) {
      item.nombre = dto.Nombre_etiquetado;
      changed = true;
    }
    if (dto.Descripcion !== undefined && dto.Descripcion !== item.descripcion) {
      item.descripcion = dto.Descripcion ?? null;
      changed = true;
    }

    if (dto.sucursal_id !== undefined && dto.sucursal_id !== item.sucursal_id) {
      const suc = await this.ensureSucursal(dto.sucursal_id);
      item.sucursal = suc;
      item.sucursal_id = suc.id;
      changed = true;
    }

    if (files?.manual?.[0]) {
      if (item.manualPath && fs.existsSync(item.manualPath)) {
        fs.unlinkSync(item.manualPath);
      }
      item.manual = fs.readFileSync(files.manual[0].path);
      item.manualPath = files.manual[0].path;
      changed = true;
    }

    if (changed) {
      item.versionActual = (item.versionActual ?? 1) + 1;
      item.fechaActualizacion = new Date();
    }

    return this.repo.save(item);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const item = await this.findOne(id);

    if (item.manualPath && fs.existsSync(item.manualPath)) {
      fs.unlinkSync(item.manualPath);
    }

    await this.repo.remove(item);
    return { message: 'Etiquetado RyP eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { id } });
    if (!item || !item.manual)
      throw new NotFoundException('Manual no encontrado');
    return item.manual;
  }
}
