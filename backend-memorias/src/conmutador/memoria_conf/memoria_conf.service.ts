import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateMemoriaConfDto } from './dto/create-memoria_conf.dto';
import { UpdateMemoriaConfDto } from './dto/update-memoria_conf.dto';
import { MemoriaConfConmutador } from './entities/memoria_conf.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MemoriaConfService {
  constructor(
    @InjectRepository(MemoriaConfConmutador)
    private readonly repo: Repository<MemoriaConfConmutador>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateMemoriaConfDto,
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

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};

    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_MCC: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_MCC: number) {
    const item = await this.repo.findOne({
      where: { Id_MCC },
      relations: ['sucursal'],
    });

    if (!item) {
      throw new NotFoundException(`MemoriaConf ${Id_MCC} no existe`);
    }
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateMemoriaConfDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const mcc = await this.findOne(id);

    if (dto.Nombre !== undefined) mcc.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) mcc.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      mcc.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      mcc.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      mcc.sucursal = sucursal;
      mcc.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (mcc.ManualPath && fs.existsSync(mcc.ManualPath)) {
        fs.unlinkSync(mcc.ManualPath);
      }
      mcc.Manual = fs.readFileSync(files.manual[0].path);
      mcc.ManualPath = files.manual[0].path;
    }

    return this.repo.save(mcc);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const mcc = await this.findOne(id);

    if (mcc.ManualPath && fs.existsSync(mcc.ManualPath)) {
      fs.unlinkSync(mcc.ManualPath);
    }

    await this.repo.remove(mcc);
    return { message: 'Memoria de conmutador eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const mcc = await this.repo.findOne({ where: { Id_MCC: id } });
    if (!mcc || !mcc.Manual)
      throw new NotFoundException('Manual no encontrado');
    return mcc.Manual;
  }
}
