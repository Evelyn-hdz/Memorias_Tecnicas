import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateDiagramaRedDto } from './dto/create-diagrama_red.dto';
import { UpdateDiagramaRedDto } from './dto/update-diagrama_red.dto';
import { DiagramaRed } from './entities/diagrama_red.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class DiagramaRedService {
  constructor(
    @InjectRepository(DiagramaRed)
    private readonly repo: Repository<DiagramaRed>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateDiagramaRedDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const now = new Date();

    const entity = this.repo.create({
      Nombre_diagrama: dto.Nombre_diagrama,
      Descripcion: dto.Descripcion ?? null,
      Version_actual: 1,
      Fecha_actualizacion: now,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal,
      sucursal_id: sucursal.id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL opcional) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};

    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_diagramaRed: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_diagramaRed: number) {
    const diag = await this.repo.findOne({
      where: { Id_diagramaRed },
      relations: ['sucursal'],
    });

    if (!diag)
      throw new NotFoundException(`DiagramaRed ${Id_diagramaRed} no existe`);
    return diag;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateDiagramaRedDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const diag = await this.findOne(id);
    let shouldBumpVersion = false;

    if (dto.Nombre_diagrama !== undefined) {
      diag.Nombre_diagrama = dto.Nombre_diagrama;
      shouldBumpVersion = true;
    }
    if (dto.Descripcion !== undefined) {
      diag.Descripcion = dto.Descripcion;
      shouldBumpVersion = true;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      diag.sucursal = sucursal;
      diag.sucursal_id = sucursal.id;
      shouldBumpVersion = true;
    }

    if (files?.manual?.[0]) {
      if (diag.ManualPath && fs.existsSync(diag.ManualPath)) {
        fs.unlinkSync(diag.ManualPath);
      }
      diag.Manual = fs.readFileSync(files.manual[0].path);
      diag.ManualPath = files.manual[0].path;
      shouldBumpVersion = true;
    }

    if (shouldBumpVersion) {
      diag.Version_actual = (diag.Version_actual ?? 1) + 1;
      diag.Fecha_actualizacion = new Date();
    }

    return this.repo.save(diag);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const diag = await this.findOne(id);

    if (diag.ManualPath && fs.existsSync(diag.ManualPath)) {
      fs.unlinkSync(diag.ManualPath);
    }

    await this.repo.remove(diag);
    return { message: 'Diagrama de Red eliminado correctamente' };
  }

  /* -------- STREAM MANUAL -------- */
  async getManual(id: number): Promise<Buffer> {
    const diag = await this.repo.findOne({ where: { Id_diagramaRed: id } });
    if (!diag || !diag.Manual)
      throw new NotFoundException('Manual no encontrado');
    return diag.Manual;
  }
}
