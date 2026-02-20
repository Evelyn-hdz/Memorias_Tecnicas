import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateMemoriaConfDto } from './dto/create-memoria_conf.dto';
import { UpdateMemoriaConfDto } from './dto/update-memoria_conf.dto';
import { MemoriaConf } from './entities/memoria_conf.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MemoriaConfService {
  constructor(
    @InjectRepository(MemoriaConf)
    private readonly repo: Repository<MemoriaConf>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateMemoriaConfDto,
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
        : null,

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
      order: { Id_MDCSAD: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_MDCSAD: number) {
    const m = await this.repo.findOne({
      where: { Id_MDCSAD },
      relations: ['sucursal'],
    });

    if (!m) throw new NotFoundException(`MemoriaConf ${Id_MDCSAD} no existe`);
    return m;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateMemoriaConfDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const m = await this.findOne(id);

    if (dto.Nombre !== undefined) m.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) m.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined) m.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined) {
      m.Fecha_actualizacion = dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : null;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      m.sucursal = sucursal;
      m.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (m.ManualPath && fs.existsSync(m.ManualPath)) {
        fs.unlinkSync(m.ManualPath);
      }
      m.Manual = fs.readFileSync(files.manual[0].path);
      m.ManualPath = files.manual[0].path;
    }

    return this.repo.save(m);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const m = await this.findOne(id);

    if (m.ManualPath && fs.existsSync(m.ManualPath)) {
      fs.unlinkSync(m.ManualPath);
    }

    await this.repo.remove(m);
    return { message: 'Memoria de configuración eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const m = await this.repo.findOne({ where: { Id_MDCSAD: id } });
    if (!m || !m.Manual) throw new NotFoundException('Manual no encontrado');
    return m.Manual;
  }
}
