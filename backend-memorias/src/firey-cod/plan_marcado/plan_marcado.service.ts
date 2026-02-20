// src/telecomunicaciones/plan_marcado/plan_marcado.service.ts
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
    files?: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      Nombre_plan: dto.Nombre_plan,
      Descripcion: dto.Descripcion ?? null,
      Version_actual: 1,
      Fecha_actualizacion: new Date(),
      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,
      sucursal_id: dto.sucursal_id,
      sucursal,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL opcional) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_planMarcado: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_planMarcado: number) {
    const plan = await this.repo.findOne({
      where: { Id_planMarcado },
      relations: ['sucursal'],
    });
    if (!plan)
      throw new NotFoundException(`PlanMarcado ${Id_planMarcado} no existe`);
    return plan;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdatePlanMarcadoDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const plan = await this.findOne(id);

    let huboCambios = false;

    if (dto.Nombre_plan !== undefined && dto.Nombre_plan !== plan.Nombre_plan) {
      plan.Nombre_plan = dto.Nombre_plan;
      huboCambios = true;
    }

    if (dto.Descripcion !== undefined && dto.Descripcion !== plan.Descripcion) {
      plan.Descripcion = dto.Descripcion;
      huboCambios = true;
    }

    if (dto.sucursal_id !== undefined && dto.sucursal_id !== plan.sucursal_id) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      plan.sucursal = sucursal;
      plan.sucursal_id = sucursal.id;
      huboCambios = true;
    }

    if (files?.manual?.[0]) {
      if (plan.ManualPath && fs.existsSync(plan.ManualPath)) {
        fs.unlinkSync(plan.ManualPath);
      }
      plan.Manual = fs.readFileSync(files.manual[0].path);
      plan.ManualPath = files.manual[0].path;
      huboCambios = true;
    }

    if (huboCambios) {
      plan.Version_actual = (plan.Version_actual ?? 0) + 1;
      plan.Fecha_actualizacion = new Date();
    }

    return this.repo.save(plan);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const plan = await this.findOne(id);

    if (plan.ManualPath && fs.existsSync(plan.ManualPath)) {
      fs.unlinkSync(plan.ManualPath);
    }

    await this.repo.remove(plan);
    return { message: 'Plan de Marcado eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const plan = await this.repo.findOne({ where: { Id_planMarcado: id } });
    if (!plan || !plan.Manual)
      throw new NotFoundException('Manual no encontrado');
    return plan.Manual;
  }
}
