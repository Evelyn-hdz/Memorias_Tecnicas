// src/telecomunicaciones/diagrama-interconexion/diagrama_interconexion.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateDiagramaInterconexionDto } from './dto/create-diagrama-interconexion.dto';
import { UpdateDiagramaInterconexionDto } from './dto/update-diagrama-interconexion.dto';
import { DiagramaInterconexionEntity } from './entities/diagrama-interconexion.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class DiagramaInterconexionService {
  constructor(
    @InjectRepository(DiagramaInterconexionEntity)
    private readonly repo: Repository<DiagramaInterconexionEntity>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateDiagramaInterconexionDto,
    manualFile?: Express.Multer.File[],
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      nombre: dto.Nombre_diagrama,
      descripcion: dto.Descripcion ?? null,
      versionActual: 1,
      fechaActualizacion: new Date(),
      manual: manualFile ? fs.readFileSync(manualFile[0].path) : null,
      manualPath: manualFile ? manualFile[0].path : null,
      sucursal,
    });

    return await this.repo.save(entity);
  }

  /* -------- LISTAR -------- */
  findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal: { id: sucursal_id } } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { id: 'DESC' },
    });
  }

  /* -------- BUSCAR UNO -------- */
  async findOne(id: number) {
    const diagrama = await this.repo.findOne({
      where: { id },
      relations: ['sucursal'],
    });

    if (!diagrama) throw new NotFoundException(`Diagrama ${id} no encontrado`);

    return diagrama;
  }

  /* -------- UPDATE (auto-incrementa versión) -------- */
  async update(
    id: number,
    dto: UpdateDiagramaInterconexionDto,
    manualFile?: Express.Multer.File[],
  ) {
    const d = await this.findOne(id);

    if (dto.Nombre_diagrama !== undefined) d.nombre = dto.Nombre_diagrama;

    if (dto.Descripcion !== undefined) d.descripcion = dto.Descripcion;

    if (dto.sucursal_id !== undefined) {
      const suc = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!suc) throw new NotFoundException('Sucursal no encontrada');

      d.sucursal = suc;
    }

    // Actualización de manual
    if (manualFile?.[0]) {
      if (d.manualPath && fs.existsSync(d.manualPath)) {
        fs.unlinkSync(d.manualPath);
      }
      d.manual = fs.readFileSync(manualFile[0].path);
      d.manualPath = manualFile[0].path;
    }

    // Incrementar versión
    d.versionActual += 1;
    d.fechaActualizacion = new Date();

    return this.repo.save(d);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const d = await this.findOne(id);

    if (d.manualPath && fs.existsSync(d.manualPath)) {
      fs.unlinkSync(d.manualPath);
    }

    await this.repo.remove(d);
    return { message: 'Diagrama eliminado correctamente' };
  }

  /* -------- GET MANUAL -------- */
  async getManual(id: number): Promise<Buffer> {
    const d = await this.repo.findOne({ where: { id } });
    if (!d || !d.manual) throw new NotFoundException('Manual no encontrado');
    return d.manual;
  }
}
