// src/documentacion/politicasyproc_bd/politicasyproc_bd.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { PoliticasyprocBd } from './entities/politicasyproc_bd.entity';
import { CreatePoliticasyprocBdDto } from './dto/create-politicasyproc_bd.dto';
import { UpdatePoliticasyprocBdDto } from './dto/update-politicasyproc_bd.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PoliticasyprocBdService {
  constructor(
    @InjectRepository(PoliticasyprocBd)
    private readonly repo: Repository<PoliticasyprocBd>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreatePoliticasyprocBdDto,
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
      order: { Id_ppbd: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_ppbd: number) {
    const doc = await this.repo.findOne({
      where: { Id_ppbd },
      relations: ['sucursal'],
    });

    if (!doc) throw new NotFoundException(`Registro ${Id_ppbd} no existe`);
    return doc;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdatePoliticasyprocBdDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const doc = await this.findOne(id);

    if (dto.Nombre !== undefined) doc.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) doc.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      doc.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      doc.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      doc.sucursal = sucursal;
      doc.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (doc.ManualPath && fs.existsSync(doc.ManualPath)) {
        fs.unlinkSync(doc.ManualPath);
      }
      doc.Manual = fs.readFileSync(files.manual[0].path);
      doc.ManualPath = files.manual[0].path;

      // OPCIONAL: auto-incrementar versión y setear fecha al actualizar manual
      // doc.Version_actual = (doc.Version_actual ?? 1) + 1;
      // doc.Fecha_actualizacion = new Date().toISOString().substring(0, 10);
    }

    return this.repo.save(doc);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const doc = await this.findOne(id);

    if (doc.ManualPath && fs.existsSync(doc.ManualPath)) {
      fs.unlinkSync(doc.ManualPath);
    }

    await this.repo.remove(doc);
    return { message: 'Registro eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const doc = await this.repo.findOne({ where: { Id_ppbd: id } });
    if (!doc || !doc.Manual)
      throw new NotFoundException('Manual no encontrado');
    return doc.Manual;
  }
}
