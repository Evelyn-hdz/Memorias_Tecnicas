// src/telecomunicaciones/memoria_instalacion/memoria_instalacion.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { MemoriaInstalacion } from './entities/memoria_instalacion.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';
import { CreateMemoriaInstalacionDto } from './dto/create-memoria_instalacion.dto';
import { UpdateMemoriaInstalacionDto } from './dto/update-memoria_instalacion.dto';

@Injectable()
export class MemoriaInstalacionService {
  constructor(
    @InjectRepository(MemoriaInstalacion)
    private readonly repo: Repository<MemoriaInstalacion>,
    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  async create(
    dto: CreateMemoriaInstalacionDto,
    files?: {
      manual_word?: Express.Multer.File[];
      manual_excel?: Express.Multer.File[];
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
      Nombre_instalacion: dto.Nombre_instalacion,
      Descripcion: dto.Descripcion ?? null,
      Comentarios: dto.Comentarios ?? null,

      // La versión/fecha se auto-ajustan con triggers; opcionalmente se puede setear aquí
      Version_actual: 1,
      Fecha_actualizacion: new Date(),

      ManualWord: files?.manual_word
        ? fs.readFileSync(files.manual_word[0].path)
        : null,
      ManualWordPath: files?.manual_word ? files.manual_word[0].path : null,

      ManualExcel: files?.manual_excel
        ? fs.readFileSync(files.manual_excel[0].path)
        : null,
      ManualExcelPath: files?.manual_excel ? files.manual_excel[0].path : null,

      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_memoriainst: 'DESC' },
    });
  }

  async findOne(Id_memoriainst: number) {
    const e = await this.repo.findOne({
      where: { Id_memoriainst },
      relations: ['sucursal'],
    });
    if (!e)
      throw new NotFoundException(
        `MemoriaInstalacion ${Id_memoriainst} no existe`,
      );
    return e;
  }

  async update(
    id: number,
    dto: UpdateMemoriaInstalacionDto,
    files?: {
      manual_word?: Express.Multer.File[];
      manual_excel?: Express.Multer.File[];
    },
  ) {
    const e = await this.findOne(id);

    if (dto.Nombre_instalacion !== undefined)
      e.Nombre_instalacion = dto.Nombre_instalacion;
    if (dto.Descripcion !== undefined) e.Descripcion = dto.Descripcion;
    if (dto.Comentarios !== undefined) e.Comentarios = dto.Comentarios;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      e.sucursal = sucursal;
      e.sucursal_id = sucursal.id;
    }

    // Word
    if (files?.manual_word?.[0]) {
      if (e.ManualWordPath && fs.existsSync(e.ManualWordPath)) {
        fs.unlinkSync(e.ManualWordPath);
      }
      e.ManualWord = fs.readFileSync(files.manual_word[0].path);
      e.ManualWordPath = files.manual_word[0].path;
      // Version/fecha se ajustan con trigger AFTER UPDATE
    }

    // Excel
    if (files?.manual_excel?.[0]) {
      if (e.ManualExcelPath && fs.existsSync(e.ManualExcelPath)) {
        fs.unlinkSync(e.ManualExcelPath);
      }
      e.ManualExcel = fs.readFileSync(files.manual_excel[0].path);
      e.ManualExcelPath = files.manual_excel[0].path;
      // Version/fecha se ajustan con trigger AFTER UPDATE
    }

    return this.repo.save(e);
  }

  async remove(id: number) {
    const e = await this.findOne(id);

    if (e.ManualWordPath && fs.existsSync(e.ManualWordPath))
      fs.unlinkSync(e.ManualWordPath);
    if (e.ManualExcelPath && fs.existsSync(e.ManualExcelPath))
      fs.unlinkSync(e.ManualExcelPath);

    await this.repo.remove(e);
    return { message: 'Memoria de instalación eliminada correctamente' };
  }

  async getWord(id: number): Promise<Buffer> {
    const e = await this.repo.findOne({ where: { Id_memoriainst: id } });
    if (!e || !e.ManualWord)
      throw new NotFoundException('Archivo Word no encontrado');
    return e.ManualWord;
  }

  async getExcel(id: number): Promise<Buffer> {
    const e = await this.repo.findOne({ where: { Id_memoriainst: id } });
    if (!e || !e.ManualExcel)
      throw new NotFoundException('Archivo Excel no encontrado');
    return e.ManualExcel;
  }
}
