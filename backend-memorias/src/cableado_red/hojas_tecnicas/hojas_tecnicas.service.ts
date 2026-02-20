import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateHojasTecnicaDto } from './dto/create-hojas_tecnica.dto';
import { UpdateHojasTecnicaDto } from './dto/update-hojas_tecnica.dto';
import { HojaTecnica } from './entities/hojas_tecnica.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class HojasTecnicasService {
  constructor(
    @InjectRepository(HojaTecnica)
    private readonly repo: Repository<HojaTecnica>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateHojasTecnicaDto,
    files: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const now = new Date();

    const entity = this.repo.create({
      Nombre_hojas: dto.Nombre_hojas,
      Descripcion: dto.Descripcion ?? null,
      Version_actual: 1,
      Fecha_actualizacion: now,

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
      order: { Id_hojas: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_hojas: number) {
    const hoja = await this.repo.findOne({
      where: { Id_hojas },
      relations: ['sucursal'],
    });
    if (!hoja) throw new NotFoundException(`HojaTecnica ${Id_hojas} no existe`);
    return hoja;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateHojasTecnicaDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const hoja = await this.findOne(id);

    if (dto.Nombre_hojas !== undefined) hoja.Nombre_hojas = dto.Nombre_hojas;
    if (dto.Descripcion !== undefined) hoja.Descripcion = dto.Descripcion;

    // Cambiar sucursal si viene
    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      hoja.sucursal = sucursal;
      hoja.sucursal_id = sucursal.id;
    }

    // Si viene archivo nuevo, reemplazar y subir versión
    if (files?.manual?.[0]) {
      if (hoja.ManualPath && fs.existsSync(hoja.ManualPath)) {
        fs.unlinkSync(hoja.ManualPath);
      }
      hoja.Manual = fs.readFileSync(files.manual[0].path);
      hoja.ManualPath = files.manual[0].path;
      hoja.Version_actual = (hoja.Version_actual ?? 0) + 1;
    }

    // Permitir override explícito de la versión si el DTO lo trae
    if (dto.Version_actual !== undefined) {
      hoja.Version_actual = dto.Version_actual;
    }

    // Actualizar fecha en cualquier cambio
    hoja.Fecha_actualizacion = new Date();

    return this.repo.save(hoja);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const hoja = await this.findOne(id);

    if (hoja.ManualPath && fs.existsSync(hoja.ManualPath)) {
      fs.unlinkSync(hoja.ManualPath);
    }

    await this.repo.remove(hoja);
    return { message: 'Hoja Técnica eliminada correctamente' };
  }

  /* -------- FILE GETTERS -------- */
  async getManual(id: number): Promise<Buffer> {
    const hoja = await this.repo.findOne({ where: { Id_hojas: id } });
    if (!hoja || !hoja.Manual)
      throw new NotFoundException('Manual no encontrado');
    return hoja.Manual;
  }
}
