import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateNodosDto } from './dto/create-nodo.dto';
import { UpdateNodosDto } from './dto/update-nodo.dto';
import { Nodos } from './entities/nodo.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class NodosService {
  constructor(
    @InjectRepository(Nodos)
    private readonly repo: Repository<Nodos>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateNodosDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      Nombre_nodos: dto.Nombre_nodos,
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
      order: { Id_nodos: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_nodos: number) {
    const nodo = await this.repo.findOne({
      where: { Id_nodos },
      relations: ['sucursal'],
    });
    if (!nodo) throw new NotFoundException(`Nodo ${Id_nodos} no existe`);
    return nodo;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateNodosDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const nodo = await this.findOne(id);

    let huboCambios = false;

    if (dto.Nombre_nodos !== undefined) {
      nodo.Nombre_nodos = dto.Nombre_nodos;
      huboCambios = true;
    }
    if (dto.Descripcion !== undefined) {
      nodo.Descripcion = dto.Descripcion;
      huboCambios = true;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      nodo.sucursal = sucursal;
      nodo.sucursal_id = sucursal.id;
      huboCambios = true;
    }

    if (files?.manual?.[0]) {
      if (nodo.ManualPath && fs.existsSync(nodo.ManualPath)) {
        fs.unlinkSync(nodo.ManualPath);
      }
      nodo.Manual = fs.readFileSync(files.manual[0].path);
      nodo.ManualPath = files.manual[0].path;
      huboCambios = true;
    }

    // Manejo de versión y fecha
    if (dto.Version_actual !== undefined) {
      nodo.Version_actual = dto.Version_actual;
    } else if (huboCambios) {
      nodo.Version_actual = (nodo.Version_actual ?? 1) + 1;
    }

    if (huboCambios || dto.Version_actual !== undefined) {
      nodo.Fecha_actualizacion = new Date();
    }

    return this.repo.save(nodo);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const nodo = await this.findOne(id);

    if (nodo.ManualPath && fs.existsSync(nodo.ManualPath)) {
      fs.unlinkSync(nodo.ManualPath);
    }

    await this.repo.remove(nodo);
    return { message: 'Nodo eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const nodo = await this.repo.findOne({ where: { Id_nodos: id } });
    if (!nodo || !nodo.Manual)
      throw new NotFoundException('Manual no encontrado');
    return nodo.Manual;
  }
}
