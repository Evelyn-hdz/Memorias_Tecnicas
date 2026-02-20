// src/telecomunicaciones/pruebas_pentascaner/pruebas_pentascaner.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import * as fs from 'fs';

import { CreatePruebasPentascanerDto } from './dto/create-pruebas_pentascaner.dto';
import { UpdatePruebasPentascanerDto } from './dto/update-pruebas_pentascaner.dto';
import { PruebasPentascanerEntity } from './entities/pruebas_pentascaner.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PruebasPentascanerService {
  constructor(
    @InjectRepository(PruebasPentascanerEntity)
    private readonly repo: Repository<PruebasPentascanerEntity>,
    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreatePruebasPentascanerDto,
    files: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      nombre: dto.Nombre_prueba,
      descripcion: dto.Descripcion ?? null,
      versionActual: 1,
      fechaActualizacion: new Date(),
      manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      manualPath: files?.manual ? files.manual[0].path : null,
      sucursal,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where: FindOptionsWhere<PruebasPentascanerEntity> | object =
      sucursal_id ? { sucursal: { id: sucursal_id } } : {};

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
    if (!item) throw new NotFoundException(`Prueba ${id} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdatePruebasPentascanerDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const item = await this.findOne(id);
    let huboCambios = false;

    if (dto.Nombre_prueba !== undefined) {
      item.nombre = dto.Nombre_prueba;
      huboCambios = true;
    }
    if (dto.Descripcion !== undefined) {
      item.descripcion = dto.Descripcion ?? null;
      huboCambios = true;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      huboCambios = true;
    }

    if (files?.manual?.[0]) {
      if (item.manualPath && fs.existsSync(item.manualPath)) {
        fs.unlinkSync(item.manualPath);
      }
      item.manual = fs.readFileSync(files.manual[0].path);
      item.manualPath = files.manual[0].path;
      huboCambios = true;
    }

    if (huboCambios) {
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
    return { message: 'Prueba Pentascaner eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { id } });
    if (!item || !item.manual)
      throw new NotFoundException('Manual no encontrado');
    return item.manual;
  }
}
