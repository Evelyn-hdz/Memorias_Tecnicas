import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateMemoriaTecnicaDto } from './dto/create-memoria_tecnica.dto';
import { UpdateMemoriaTecnicaDto } from './dto/update-memoria_tecnica.dto';
import { MemoriaTecnica } from './entities/memoria_tecnica.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MemoriaTecnicaService {
  constructor(
    @InjectRepository(MemoriaTecnica)
    private readonly repo: Repository<MemoriaTecnica>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateMemoriaTecnicaDto,
    files: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      Nombre_memoria: dto.Nombre_memoria,
      Descripcion: dto.Descripcion ?? null,
      Version_actual: 1,
      Fecha_actualizacion: new Date(),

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
      order: { Id_memoria: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_memoria: number) {
    const m = await this.repo.findOne({
      where: { Id_memoria },
      relations: ['sucursal'],
    });
    if (!m) throw new NotFoundException(`Memoria ${Id_memoria} no existe`);
    return m;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateMemoriaTecnicaDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const m = await this.findOne(id);

    // Track if something relevante cambió (para versionar)
    let changed = false;

    if (
      dto.Nombre_memoria !== undefined &&
      dto.Nombre_memoria !== m.Nombre_memoria
    ) {
      m.Nombre_memoria = dto.Nombre_memoria;
      changed = true;
    }
    if (dto.Descripcion !== undefined && dto.Descripcion !== m.Descripcion) {
      m.Descripcion = dto.Descripcion;
      changed = true;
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
      changed = true;
    }

    // Si cambió nombre/descripcion o se reemplazó el manual => nueva versión
    if (changed) {
      m.Version_actual = (m.Version_actual ?? 1) + 1;
      m.Fecha_actualizacion = new Date();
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
    return { message: 'Memoria Técnica eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const m = await this.repo.findOne({ where: { Id_memoria: id } });
    if (!m || !m.Manual) throw new NotFoundException('Manual no encontrado');
    return m.Manual;
  }
}
