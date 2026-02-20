// src/telecomunicaciones/ftdisp/ftdisp.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateFTDispDto } from './dto/create-ficha-tec-disp.dto';
import { UpdateFTDispDto } from './dto/update-ficha-tec-disp.dto';
import { FTDisp } from './entities/ficha-tec-disp.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FTDispService {
  constructor(
    @InjectRepository(FTDisp)
    private readonly repo: Repository<FTDisp>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFTDispDto,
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

      sucursal: sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (con filtro por sucursal opcional) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_FTD: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FTD: number) {
    const row = await this.repo.findOne({
      where: { Id_FTD },
      relations: ['sucursal'],
    });
    if (!row) throw new NotFoundException(`FTDisp ${Id_FTD} no existe`);
    return row;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFTDispDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const row = await this.findOne(id);

    if (dto.Nombre !== undefined) row.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) row.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      row.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      row.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const suc = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!suc) throw new NotFoundException('Sucursal no encontrada');
      row.sucursal = suc;
      row.sucursal_id = suc.id;
    }

    if (files?.manual?.[0]) {
      if (row.ManualPath && fs.existsSync(row.ManualPath)) {
        fs.unlinkSync(row.ManualPath);
      }
      row.Manual = fs.readFileSync(files.manual[0].path);
      row.ManualPath = files.manual[0].path;
    }

    return this.repo.save(row);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const row = await this.findOne(id);

    if (row.ManualPath && fs.existsSync(row.ManualPath)) {
      fs.unlinkSync(row.ManualPath);
    }

    await this.repo.remove(row);
    return { message: 'Ficha técnica eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const row = await this.repo.findOne({ where: { Id_FTD: id } });
    if (!row || !row.Manual)
      throw new NotFoundException('Manual no encontrado');
    return row.Manual;
  }
}
