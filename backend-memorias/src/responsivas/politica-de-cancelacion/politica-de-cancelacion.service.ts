// src/politicas/politica_cancelacion/politica_cancelacion.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreatePoliticaCancelacionDto } from './dto/create-politica-de-cancelacion.dto';
import { UpdatePoliticaCancelacionDto } from './dto/update-politica-de-cancelacion.dto';
import { PoliticaCancelacion } from './entities/politica-de-cancelacion.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PoliticaCancelacionService {
  constructor(
    @InjectRepository(PoliticaCancelacion)
    private readonly repo: Repository<PoliticaCancelacion>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreatePoliticaCancelacionDto,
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
      Observaciones: dto.Observaciones ?? null,
      Version: dto.Version,
      Fecha: new Date(dto.Fecha),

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
    dto: UpdatePoliticaCancelacionDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const pol = await this.findOne(id);

    if (dto.Nombre !== undefined) pol.Nombre = dto.Nombre;
    if (dto.Observaciones !== undefined) pol.Observaciones = dto.Observaciones;
    if (dto.Version !== undefined) pol.Version = dto.Version;
    if (dto.Fecha !== undefined) pol.Fecha = new Date(dto.Fecha);

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      pol.sucursal = sucursal;
      pol.sucursal_id = sucursal.id;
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
    return { message: 'Política de Cancelación eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const pol = await this.repo.findOne({ where: { Id_politica: id } });
    if (!pol || !pol.Manual)
      throw new NotFoundException('Manual no encontrado');
    return pol.Manual;
  }
}
