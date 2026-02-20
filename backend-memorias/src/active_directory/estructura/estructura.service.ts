import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { EstructuraAD } from './entities/estructura.entity';
import { CreateEstructuraAdDto } from './dto/create-estructura.dto';
import { UpdateEstructuraAdDto } from './dto/update-estructura.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class EstructuraAdService {
  constructor(
    @InjectRepository(EstructuraAD)
    private readonly repo: Repository<EstructuraAD>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  private today(): Date {
    const now = new Date();
    // Solo fecha (00:00:00) si quieres guardar sin hora
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  /* -------- CREATE -------- */
  async create(
    dto: CreateEstructuraAdDto,
    files: { manual?: Express.Multer.File[] },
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
      Fecha_actualizacion: dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : this.today(),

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
      order: { Id_EAD: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_EAD: number) {
    const row = await this.repo.findOne({
      where: { Id_EAD },
      relations: ['sucursal'],
    });

    if (!row) throw new NotFoundException(`EstructuraAD ${Id_EAD} no existe`);
    return row;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateEstructuraAdDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const ead = await this.findOne(id);

    if (dto.Nombre !== undefined) ead.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) ead.Tipo = dto.Tipo;

    if (dto.Version_actual !== undefined)
      ead.Version_actual = dto.Version_actual;

    if (dto.Fecha_actualizacion !== undefined)
      ead.Fecha_actualizacion = new Date(dto.Fecha_actualizacion);

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      ead.sucursal = sucursal;
      ead.sucursal_id = sucursal.id;
    }

    // Si suben un nuevo manual, actualizamos binario, ruta, versión y fecha
    if (files?.manual?.[0]) {
      if (ead.ManualPath && fs.existsSync(ead.ManualPath)) {
        fs.unlinkSync(ead.ManualPath);
      }
      ead.Manual = fs.readFileSync(files.manual[0].path);
      ead.ManualPath = files.manual[0].path;

      ead.Version_actual = (ead.Version_actual ?? 1) + 1;
      ead.Fecha_actualizacion = this.today();
    }

    return this.repo.save(ead);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const ead = await this.findOne(id);

    if (ead.ManualPath && fs.existsSync(ead.ManualPath)) {
      fs.unlinkSync(ead.ManualPath);
    }

    await this.repo.remove(ead);
    return { message: 'Estructura AD eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const ead = await this.repo.findOne({ where: { Id_EAD: id } });
    if (!ead || !ead.Manual)
      throw new NotFoundException('Manual no encontrado');
    return ead.Manual;
  }
}
