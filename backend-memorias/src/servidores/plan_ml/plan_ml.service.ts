import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreatePlanMlDto } from './dto/create-plan_ml.dto';
import { UpdatePlanMlDto } from './dto/update-plan_ml.dto';
import { PlanML } from './entities/plan_ml.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PlanMlService {
  constructor(
    @InjectRepository(PlanML)
    private readonly repo: Repository<PlanML>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreatePlanMlDto,
    files: {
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
      Nombre_plan: dto.Nombre_plan,
      Descripcion: dto.Descripcion ?? null,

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
      order: { Id_planML: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_planML: number) {
    const plan = await this.repo.findOne({
      where: { Id_planML },
      relations: ['sucursal'],
    });

    if (!plan) throw new NotFoundException(`Plan ML ${Id_planML} no existe`);
    return plan;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdatePlanMlDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const plan = await this.findOne(id);

    if (dto.Nombre_plan !== undefined) plan.Nombre_plan = dto.Nombre_plan;
    if (dto.Descripcion !== undefined) plan.Descripcion = dto.Descripcion;

    if (dto.sucursal_id !== undefined) {
      if (dto.sucursal_id === null) {
        plan.sucursal = undefined;
        plan.sucursal_id = undefined;
      } else {
        const sucursal = await this.sucursalRepo.findOne({
          where: { id: dto.sucursal_id },
        });
        if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
        plan.sucursal = sucursal;
        plan.sucursal_id = sucursal.id;
      }
    }

    if (files?.manual?.[0]) {
      if (plan.ManualPath && fs.existsSync(plan.ManualPath)) {
        fs.unlinkSync(plan.ManualPath);
      }
      plan.Manual = fs.readFileSync(files.manual[0].path);
      plan.ManualPath = files.manual[0].path;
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
    return { message: 'Plan ML eliminado correctamente' };
  }

  /* -------- GET MANUAL (BINARIO) -------- */
  async getManual(id: number): Promise<Buffer> {
    const plan = await this.repo.findOne({ where: { Id_planML: id } });
    if (!plan || !plan.Manual)
      throw new NotFoundException('Manual no encontrado');
    return plan.Manual;
  }
}
