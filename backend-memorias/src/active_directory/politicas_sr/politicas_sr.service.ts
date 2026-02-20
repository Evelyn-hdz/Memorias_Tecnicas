// src/seguridad/politicas_sr/politicas_sr.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreatePoliticasSrDto } from './dto/create-politicas_sr.dto';
import { UpdatePoliticasSrDto } from './dto/update-politicas_sr.dto';
import { PoliticasSr } from './entities/politicas_sr.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PoliticasSrService {
  constructor(
    @InjectRepository(PoliticasSr)
    private readonly repo: Repository<PoliticasSr>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreatePoliticasSrDto,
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
      // si mandas fecha en el body la usamos; si no, se deja null
      Fecha_actualizacion: dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : null,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      // Version_actual inicia en 1 (default DB)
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
      order: { Id_PDSR: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_PDSR: number) {
    const item = await this.repo.findOne({
      where: { Id_PDSR },
      relations: ['sucursal'],
    });

    if (!item) throw new NotFoundException(`Política ${Id_PDSR} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdatePoliticasSrDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const item = await this.findOne(id);

    if (dto.Nombre !== undefined) item.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) item.Tipo = dto.Tipo;

    if (dto.Fecha_actualizacion !== undefined) {
      item.Fecha_actualizacion = dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : null;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      item.sucursal = sucursal;
      item.sucursal_id = sucursal.id;
    }

    // Si suben nuevo PDF, se elimina el anterior y se incrementa la version
    if (files?.manual?.[0]) {
      if (item.ManualPath && fs.existsSync(item.ManualPath)) {
        fs.unlinkSync(item.ManualPath);
      }
      item.Manual = fs.readFileSync(files.manual[0].path);
      item.ManualPath = files.manual[0].path;
      // bump de versión y fecha de actualización automática
      item.Version_actual = (item.Version_actual ?? 1) + 1;
      item.Fecha_actualizacion = new Date();
    }

    return this.repo.save(item);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const item = await this.findOne(id);

    if (item.ManualPath && fs.existsSync(item.ManualPath)) {
      fs.unlinkSync(item.ManualPath);
    }

    await this.repo.remove(item);
    return { message: 'Política eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_PDSR: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
