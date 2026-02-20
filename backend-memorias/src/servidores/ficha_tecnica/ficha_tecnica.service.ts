// src/telecomunicaciones/ficha_tecnica/ficha_tecnica.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { FichaTecnica } from './entities/ficha_tecnica.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';
import { CreateFichaTecnicaDto } from './dto/create-ficha_tecnica.dto';
import { UpdateFichaTecnicaDto } from './dto/update-ficha_tecnica.dto';

@Injectable()
export class FichaTecnicaService {
  constructor(
    @InjectRepository(FichaTecnica)
    private readonly repo: Repository<FichaTecnica>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFichaTecnicaDto,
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

    const manualPath = files?.manual ? files.manual[0].path : null;
    const manualBin = files?.manual
      ? fs.readFileSync(files.manual[0].path)
      : null;

    const entity = this.repo.create({
      Nombre_Ficha: dto.Nombre_Ficha,
      Tipo_ficha: dto.Tipo_ficha,
      Manual: manualBin,
      ManualPath: manualPath,
      sucursal,
      sucursal_id: dto.sucursal_id,

      // Versionado automático si se sube manual
      Version_actual: manualBin ? 1 : null,
      Fecha_actualizacion: manualBin ? new Date() : null,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_ficha: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_ficha: number) {
    const ficha = await this.repo.findOne({
      where: { Id_ficha },
      relations: ['sucursal'],
    });
    if (!ficha)
      throw new NotFoundException(`Ficha técnica ${Id_ficha} no existe`);
    return ficha;
  }

  /* -------- UPDATE (CAMPOS Y/O MANUAL) -------- */
  async update(
    id: number,
    dto: UpdateFichaTecnicaDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const ficha = await this.findOne(id);

    if (dto.Nombre_Ficha !== undefined) ficha.Nombre_Ficha = dto.Nombre_Ficha;
    if (dto.Tipo_ficha !== undefined) ficha.Tipo_ficha = dto.Tipo_ficha;

    if (dto.sucursal_id !== undefined) {
      const suc = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!suc) throw new NotFoundException('Sucursal no encontrada');
      ficha.sucursal = suc;
      ficha.sucursal_id = suc.id;
    }

    // Reemplazo de manual (opcional)
    if (files?.manual?.[0]) {
      if (ficha.ManualPath && fs.existsSync(ficha.ManualPath)) {
        fs.unlinkSync(ficha.ManualPath);
      }
      ficha.Manual = fs.readFileSync(files.manual[0].path);
      ficha.ManualPath = files.manual[0].path;

      ficha.Version_actual = (ficha.Version_actual ?? 0) + 1;
      ficha.Fecha_actualizacion = new Date();
    }

    return this.repo.save(ficha);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const ficha = await this.findOne(id);

    if (ficha.ManualPath && fs.existsSync(ficha.ManualPath)) {
      fs.unlinkSync(ficha.ManualPath);
    }

    await this.repo.remove(ficha);
    return { message: 'Ficha técnica eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const ficha = await this.repo.findOne({ where: { Id_ficha: id } });
    if (!ficha || !ficha.Manual)
      throw new NotFoundException('Manual no encontrado');
    return ficha.Manual;
  }
}
