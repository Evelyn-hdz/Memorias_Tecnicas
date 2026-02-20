import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { ResponsivaEquipComp } from './entities/responsiva_equip_comp.entity';
import { CreateResponsivaEquipCompDto } from './dto/create-responsiva_equip_comp.dto';
import { UpdateResponsivaEquipCompDto } from './dto/update-responsiva_equip_comp.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class ResponsivaEquipCompService {
  constructor(
    @InjectRepository(ResponsivaEquipComp)
    private readonly repo: Repository<ResponsivaEquipComp>,
    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateResponsivaEquipCompDto,
    files?: {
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
      Nombre: dto.Nombre,
      Observaciones: dto.Observaciones ?? null,
      Version: dto.Version ?? 1,
      Fecha: dto.Fecha ? new Date(dto.Fecha) : new Date(),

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
      order: { Id_responsiva: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_responsiva: number) {
    const r = await this.repo.findOne({
      where: { Id_responsiva },
      relations: ['sucursal'],
    });

    if (!r)
      throw new NotFoundException(`Responsiva ${Id_responsiva} no existe`);
    return r;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateResponsivaEquipCompDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const r = await this.findOne(id);

    if (dto.Nombre !== undefined) r.Nombre = dto.Nombre;
    if (dto.Observaciones !== undefined) r.Observaciones = dto.Observaciones;
    if (dto.Version !== undefined) r.Version = dto.Version;
    if (dto.Fecha !== undefined) r.Fecha = new Date(dto.Fecha);

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      r.sucursal = sucursal;
      r.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (r.ManualPath && fs.existsSync(r.ManualPath)) {
        fs.unlinkSync(r.ManualPath);
      }
      r.Manual = fs.readFileSync(files.manual[0].path);
      r.ManualPath = files.manual[0].path;
    }

    return this.repo.save(r);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const r = await this.findOne(id);

    if (r.ManualPath && fs.existsSync(r.ManualPath)) {
      fs.unlinkSync(r.ManualPath);
    }

    await this.repo.remove(r);
    return { message: 'Responsiva eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const r = await this.repo.findOne({ where: { Id_responsiva: id } });
    if (!r || !r.Manual) throw new NotFoundException('Manual no encontrado');
    return r.Manual;
  }
}
