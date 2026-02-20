// src/telecomunicaciones/matriz_licencia/matriz_licencia.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateMatrizLicenciaDto } from './dto/create-matriz_licencia.dto';
import { UpdateMatrizLicenciaDto } from './dto/update-matriz_licencia.dto';
import { MatrizLicencia } from './entities/matriz_licencia.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MatrizLicenciaService {
  constructor(
    @InjectRepository(MatrizLicencia)
    private readonly repo: Repository<MatrizLicencia>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateMatrizLicenciaDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const fechaDto = dto.Fecha_actualizacion;
    const fecha =
      typeof fechaDto === 'string' && fechaDto.trim() !== ''
        ? new Date(fechaDto)
        : null;

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion: fecha,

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
      order: { Id_FichaMLE: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FichaMLE: number) {
    const fila = await this.repo.findOne({
      where: { Id_FichaMLE },
      relations: ['sucursal'],
    });
    if (!fila) throw new NotFoundException(`Ficha ${Id_FichaMLE} no existe`);
    return fila;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateMatrizLicenciaDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const fila = await this.findOne(id);

    if (dto.Nombre !== undefined) fila.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) fila.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      fila.Version_actual = dto.Version_actual;

    if (dto.Fecha_actualizacion !== undefined) {
      fila.Fecha_actualizacion =
        typeof dto.Fecha_actualizacion === 'string' &&
        dto.Fecha_actualizacion.trim() !== ''
          ? new Date(dto.Fecha_actualizacion)
          : null;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      fila.sucursal = sucursal;
      fila.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (fila.ManualPath && fs.existsSync(fila.ManualPath)) {
        fs.unlinkSync(fila.ManualPath);
      }
      fila.Manual = fs.readFileSync(files.manual[0].path);
      fila.ManualPath = files.manual[0].path;
    }

    return this.repo.save(fila);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const fila = await this.findOne(id);

    if (fila.ManualPath && fs.existsSync(fila.ManualPath)) {
      fs.unlinkSync(fila.ManualPath);
    }

    await this.repo.remove(fila);
    return { message: 'Ficha de licenciamiento eliminada correctamente' };
  }

  /* -------- FILE GETTERS -------- */
  async getManual(id: number): Promise<Buffer> {
    const fila = await this.repo.findOne({ where: { Id_FichaMLE: id } });
    if (!fila || !fila.Manual)
      throw new NotFoundException('Manual no encontrado');
    return fila.Manual;
  }
}
