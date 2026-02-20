// src/telecomunicaciones/matriz_segmentacion/matriz_segmentacion.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateMatrizSegmentacionDto } from './dto/create-matriz-segmentacion.dto';
import { UpdateMatrizSegmentacionDto } from './dto/update-matriz-segmentacion.dto';
import { MatrizSegmentacionEntity } from './entities/matriz-segmentacion.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MatrizSegmentacionService {
  constructor(
    @InjectRepository(MatrizSegmentacionEntity)
    private readonly repo: Repository<MatrizSegmentacionEntity>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateMatrizSegmentacionDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      nombre: dto.Nombre_matriz,
      descripcion: dto.Descripcion ?? null,
      versionActual: 1,
      fechaActualizacion: new Date(),

      manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      manualPath: files?.manual ? files.manual[0].path : null,

      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (por sucursal opcional) -------- */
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
    if (!item) throw new NotFoundException(`Matriz ${id} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateMatrizSegmentacionDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const item = await this.findOne(id);

    let huboCambio = false;

    if (dto.Nombre_matriz !== undefined) {
      item.nombre = dto.Nombre_matriz;
      huboCambio = true;
    }
    if (dto.Descripcion !== undefined) {
      item.descripcion = dto.Descripcion ?? null;
      huboCambio = true;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      item.sucursal_id = sucursal.id;
      huboCambio = true;
    }

    if (files?.manual?.[0]) {
      if (item.manualPath && fs.existsSync(item.manualPath)) {
        fs.unlinkSync(item.manualPath);
      }
      item.manual = fs.readFileSync(files.manual[0].path);
      item.manualPath = files.manual[0].path;
      huboCambio = true;
    }

    if (huboCambio) {
      item.versionActual = (item.versionActual ?? 0) + 1;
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
    return { message: 'Matriz de Segmentación eliminada correctamente' };
  }

  /* -------- FILE GETTERS -------- */
  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { id } });
    if (!item || !item.manual)
      throw new NotFoundException('Manual no encontrado');
    return item.manual;
  }
}
