import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateResponsivasEquiposVasDto } from './dto/create-responsivas_equipos_va.dto';
import { UpdateResponsivasEquiposVasDto } from './dto/update-responsivas_equipos_va.dto';
import { ResponsivasEquiposVas } from './entities/responsivas_equipos_va.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class ResponsivasEquiposVasService {
  constructor(
    @InjectRepository(ResponsivasEquiposVas)
    private readonly repo: Repository<ResponsivasEquiposVas>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateResponsivasEquiposVasDto,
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
      order: { Id_responsiva: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_responsiva: number) {
    const item = await this.repo.findOne({
      where: { Id_responsiva },
      relations: ['sucursal'],
    });

    if (!item)
      throw new NotFoundException(`Responsiva VAS ${Id_responsiva} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateResponsivasEquiposVasDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const item = await this.findOne(id);

    if (dto.Nombre !== undefined) item.Nombre = dto.Nombre;
    if (dto.Observaciones !== undefined) item.Observaciones = dto.Observaciones;
    if (dto.Version !== undefined) item.Version = dto.Version;
    if (dto.Fecha !== undefined) item.Fecha = new Date(dto.Fecha);

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      item.sucursal_id = sucursal.id as any; // ajusta si tu PK difiere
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
    return { message: 'Responsiva VAS eliminada correctamente' };
  }

  /* -------- GET MANUAL -------- */
  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_responsiva: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
