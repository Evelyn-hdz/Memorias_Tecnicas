import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateEvilisCompDto } from './dto/create-evilis_comp.dto';
import { UpdateEvilisCompDto } from './dto/update-evilis_comp.dto';
import { EvilisComp } from './entities/evilis_comp.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class EvilisCompService {
  constructor(
    @InjectRepository(EvilisComp)
    private readonly repo: Repository<EvilisComp>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateEvilisCompDto,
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
      order: { Id_EDLEC: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_EDLEC: number) {
    const item = await this.repo.findOne({
      where: { Id_EDLEC },
      relations: ['sucursal'],
    });

    if (!item) throw new NotFoundException(`EvilisComp ${Id_EDLEC} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateEvilisCompDto,
    files?: {
      manual?: Express.Multer.File[];
    },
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
      if (item.ManualPath && fs.existsSync(item.ManualPath)) {
        fs.unlinkSync(item.ManualPath);
      }
      item.Manual = fs.readFileSync(files.manual[0].path);
      item.ManualPath = files.manual[0].path;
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
    return { message: 'Registro eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_EDLEC: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
