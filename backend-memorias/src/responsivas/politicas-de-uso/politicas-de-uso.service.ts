// src/telecomunicaciones/politica_uso/politica_uso.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreatePoliticaUsoDto } from './dto/create-politicas-de-uso.dto';
import { UpdatePoliticaUsoDto } from './dto/update-politicas-de-uso.dto';
import { PoliticaUso } from './entities/politicas-de-uso.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PoliticaUsoService {
  constructor(
    @InjectRepository(PoliticaUso)
    private readonly repo: Repository<PoliticaUso>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreatePoliticaUsoDto,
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
      Nombre: dto.nombre,
      Observaciones: dto.observaciones ?? null,
      Version: dto.version,
      Fecha: new Date(dto.fecha),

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
      order: { Id_politica: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_politica: number) {
    const pol = await this.repo.findOne({
      where: { Id_politica },
      relations: ['sucursal'],
    });

    if (!pol) throw new NotFoundException(`Política ${Id_politica} no existe`);
    return pol;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdatePoliticaUsoDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const pol = await this.findOne(id);

    if (dto.nombre !== undefined) pol.Nombre = dto.nombre;
    if (dto.observaciones !== undefined) pol.Observaciones = dto.observaciones;
    if (dto.version !== undefined) pol.Version = dto.version;
    if (dto.fecha !== undefined) pol.Fecha = new Date(dto.fecha);

    if (dto.sucursal_id !== undefined) {
      if (dto.sucursal_id === null) {
        pol.sucursal = undefined;
        pol.sucursal_id = undefined;
      } else {
        const sucursal = await this.sucursalRepo.findOne({
          where: { id: dto.sucursal_id },
        });
        if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
        pol.sucursal = sucursal;
        pol.sucursal_id = sucursal.id;
      }
    }

    if (files?.manual?.[0]) {
      if (pol.ManualPath && fs.existsSync(pol.ManualPath)) {
        fs.unlinkSync(pol.ManualPath);
      }
      pol.Manual = fs.readFileSync(files.manual[0].path);
      pol.ManualPath = files.manual[0].path;
    }

    return this.repo.save(pol);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const pol = await this.findOne(id);

    if (pol.ManualPath && fs.existsSync(pol.ManualPath)) {
      fs.unlinkSync(pol.ManualPath);
    }

    await this.repo.remove(pol);
    return { message: 'Política de Uso eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const pol = await this.repo.findOne({ where: { Id_politica: id } });
    if (!pol || !pol.Manual)
      throw new NotFoundException('Manual no encontrado');
    return pol.Manual;
  }
}
