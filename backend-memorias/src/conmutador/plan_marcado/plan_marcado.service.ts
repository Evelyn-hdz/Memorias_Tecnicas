import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreatePlanMarcadoDto } from './dto/create-plan_marcado.dto';
import { UpdatePlanMarcadoDto } from './dto/update-plan_marcado.dto';
import { PlanMarcado } from './entities/plan_marcado.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PlanMarcadoService {
  constructor(
    @InjectRepository(PlanMarcado)
    private readonly repo: Repository<PlanMarcado>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreatePlanMarcadoDto,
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

    const nowISO = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion: dto.Fecha_actualizacion ?? nowISO,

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
      order: { Id_PMC: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_PMC: number) {
    const pmc = await this.repo.findOne({
      where: { Id_PMC },
      relations: ['sucursal'],
    });

    if (!pmc) throw new NotFoundException(`PlanMarcado ${Id_PMC} no existe`);
    return pmc;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdatePlanMarcadoDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const pmc = await this.findOne(id);

    if (dto.Nombre !== undefined) pmc.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) pmc.Tipo = dto.Tipo;

    // Si actualizas manual, incrementamos versión y fecha
    if (files?.manual?.[0]) {
      if (pmc.ManualPath && fs.existsSync(pmc.ManualPath)) {
        fs.unlinkSync(pmc.ManualPath);
      }
      pmc.Manual = fs.readFileSync(files.manual[0].path);
      pmc.ManualPath = files.manual[0].path;

      pmc.Version_actual = (pmc.Version_actual ?? 0) + 1;
      pmc.Fecha_actualizacion = new Date().toISOString().slice(0, 10);
    } else {
      if (dto.Version_actual !== undefined)
        pmc.Version_actual = dto.Version_actual;
      if (dto.Fecha_actualizacion !== undefined)
        pmc.Fecha_actualizacion = dto.Fecha_actualizacion;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      pmc.sucursal = sucursal;
      pmc.sucursal_id = sucursal.id;
    }

    return this.repo.save(pmc);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const pmc = await this.findOne(id);

    if (pmc.ManualPath && fs.existsSync(pmc.ManualPath)) {
      fs.unlinkSync(pmc.ManualPath);
    }

    await this.repo.remove(pmc);
    return { message: 'Plan de Marcado eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const pmc = await this.repo.findOne({ where: { Id_PMC: id } });
    if (!pmc || !pmc.Manual)
      throw new NotFoundException('Manual no encontrado');
    return pmc.Manual;
  }
}
