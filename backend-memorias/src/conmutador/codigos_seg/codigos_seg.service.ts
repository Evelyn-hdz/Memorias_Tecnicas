// src/telecomunicaciones/codigo_seg/codigo_seg.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CodigoSegConmutador } from './entities/codigos_seg.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';
import { CreateCodigoSegConmutadorDto } from './dto/create-codigos_seg.dto';
import { UpdateCodigoSegConmutadorDto } from './dto/update-codigos_seg.dto';

@Injectable()
export class CodigoSegService {
  constructor(
    @InjectRepository(CodigoSegConmutador)
    private readonly repo: Repository<CodigoSegConmutador>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateCodigoSegConmutadorDto,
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
      Fecha_actualizacion: dto.Fecha_actualizacion,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL opcional) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_CSCon: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_CSCon: number) {
    const item = await this.repo.findOne({
      where: { Id_CSCon },
      relations: ['sucursal'],
    });
    if (!item) throw new NotFoundException(`CódigoSeg ${Id_CSCon} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateCodigoSegConmutadorDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const item = await this.findOne(id);

    if (dto.Nombre !== undefined) item.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) item.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      item.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      item.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      item.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      // Si suben un nuevo manual, actualiza archivo en disco y buffer
      if (item.ManualPath && fs.existsSync(item.ManualPath)) {
        fs.unlinkSync(item.ManualPath);
      }
      item.Manual = fs.readFileSync(files.manual[0].path);
      item.ManualPath = files.manual[0].path;

      // Opcional: si no te enviaron Version_actual, podrías incrementar:
      if (dto.Version_actual === undefined) {
        item.Version_actual = (item.Version_actual ?? 1) + 1;
      }
      // Opcional: si no te enviaron Fecha_actualizacion, podrías sellar con hoy:
      if (dto.Fecha_actualizacion === undefined) {
        const hoy = new Date();
        const yyyy = hoy.getFullYear();
        const mm = String(hoy.getMonth() + 1).padStart(2, '0');
        const dd = String(hoy.getDate()).padStart(2, '0');
        item.Fecha_actualizacion = `${yyyy}-${mm}-${dd}`;
      }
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
    return { message: 'Código de seguridad eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_CSCon: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
