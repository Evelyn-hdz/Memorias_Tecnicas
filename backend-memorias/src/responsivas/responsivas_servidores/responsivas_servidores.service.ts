// src/telecomunicaciones/responsivas_servidores/responsivas_servidores.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateResponsivasServidoresDto } from './dto/create-responsivas_servidore.dto';
import { UpdateResponsivasServidoresDto } from './dto/update-responsivas_servidore.dto';
import { ResponsivasServidoresEntity } from './entities/responsivas_servidore.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class ResponsivasServidoresService {
  constructor(
    @InjectRepository(ResponsivasServidoresEntity)
    private readonly repo: Repository<ResponsivasServidoresEntity>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateResponsivasServidoresDto,
    files: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      nombre: dto.Nombre_responsiva,
      descripcion: dto.Descripcion ?? null,
      versionActual: dto.Version_actual,
      fechaActualizacion: dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : new Date(),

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
    if (!item)
      throw new NotFoundException(`ResponsivaServidor ${id} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateResponsivasServidoresDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const item = await this.findOne(id);

    if (dto.Nombre_responsiva !== undefined)
      item.nombre = dto.Nombre_responsiva;
    if (dto.Descripcion !== undefined)
      item.descripcion = dto.Descripcion ?? null;
    if (dto.Version_actual !== undefined)
      item.versionActual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      item.fechaActualizacion = new Date(dto.Fecha_actualizacion);

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      item.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (item.manualPath && fs.existsSync(item.manualPath)) {
        fs.unlinkSync(item.manualPath);
      }
      item.manual = fs.readFileSync(files.manual[0].path);
      item.manualPath = files.manual[0].path;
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
    return { message: 'Responsiva de Servidor eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { id } });
    if (!item || !item.manual)
      throw new NotFoundException('Manual no encontrado');
    return item.manual;
  }
}
