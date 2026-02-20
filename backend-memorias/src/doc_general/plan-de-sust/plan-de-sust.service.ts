import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreatePlanDeSustDto } from './dto/create-plan-de-sust.dto';
import { UpdatePlanDeSustDto } from './dto/update-plan-de-sust.dto';
import { PlanDeSustEntity } from './entities/plan-de-sust.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PlanDeSustService {
  constructor(
    @InjectRepository(PlanDeSustEntity)
    private readonly repo: Repository<PlanDeSustEntity>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreatePlanDeSustDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const now = new Date();

    const entity = this.repo.create({
      nombre: dto.Nombre,
      descripcion: dto.Descripcion ?? null,
      versionActual: 1,
      fechaActualizacion: now,
      manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      manualPath: files?.manual ? files.manual[0].path : null,
      sucursal,
      sucursal_id: sucursal.id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { id: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const plan = await this.repo.findOne({
      where: { id },
      relations: ['sucursal'],
    });
    if (!plan) throw new NotFoundException(`PlanDeSust ${id} no existe`);
    return plan;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdatePlanDeSustDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const plan = await this.findOne(id);

    let touchedForVersion = false;

    if (dto.Nombre !== undefined && dto.Nombre !== plan.nombre) {
      plan.nombre = dto.Nombre;
      touchedForVersion = true;
    }
    if (dto.Descripcion !== undefined && dto.Descripcion !== plan.descripcion) {
      plan.descripcion = dto.Descripcion ?? null;
      touchedForVersion = true;
    }

    if (dto.sucursal_id !== undefined && dto.sucursal_id !== plan.sucursal_id) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      plan.sucursal = sucursal;
      plan.sucursal_id = sucursal.id;
      // El cambio de sucursal no incrementa versión técnica del documento.
    }

    if (files?.manual?.[0]) {
      if (plan.manualPath && fs.existsSync(plan.manualPath)) {
        fs.unlinkSync(plan.manualPath);
      }
      plan.manual = fs.readFileSync(files.manual[0].path);
      plan.manualPath = files.manual[0].path;
      touchedForVersion = true;
    }

    if (touchedForVersion) {
      plan.versionActual = (plan.versionActual ?? 0) + 1;
      plan.fechaActualizacion = new Date();
    }

    return this.repo.save(plan);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const plan = await this.findOne(id);

    if (plan.manualPath && fs.existsSync(plan.manualPath)) {
      fs.unlinkSync(plan.manualPath);
    }

    await this.repo.remove(plan);
    return { message: 'Plan de Sustitución eliminado correctamente' };
  }

  /* -------- GET MANUAL (BINARIO) -------- */
  async getManual(id: number): Promise<Buffer> {
    const plan = await this.repo.findOne({ where: { id } });
    if (!plan || !plan.manual)
      throw new NotFoundException('Manual no encontrado');
    return plan.manual;
  }
}
