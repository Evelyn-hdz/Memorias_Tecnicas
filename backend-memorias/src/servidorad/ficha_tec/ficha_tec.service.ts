import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { FichaTec } from './entities/ficha_tec.entity';
import { CreateFichaTecDto } from './dto/create-ficha_tec.dto';
import { UpdateFichaTecDto } from './dto/update-ficha_tec.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FichaTecService {
  constructor(
    @InjectRepository(FichaTec)
    private readonly repo: Repository<FichaTec>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFichaTecDto,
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

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion: dto.Fecha_actualizacion ?? null,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (filtrar opcional por sucursal) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_FichaSAD: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const ficha = await this.repo.findOne({
      where: { Id_FichaSAD: id },
      relations: ['sucursal'],
    });
    if (!ficha) throw new NotFoundException(`FichaTec ${id} no existe`);
    return ficha;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFichaTecDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const ficha = await this.findOne(id);

    if (dto.Nombre !== undefined) ficha.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) ficha.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      ficha.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      ficha.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      ficha.sucursal = sucursal;
      ficha.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (ficha.ManualPath && fs.existsSync(ficha.ManualPath)) {
        fs.unlinkSync(ficha.ManualPath);
      }
      ficha.Manual = fs.readFileSync(files.manual[0].path);
      ficha.ManualPath = files.manual[0].path;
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

  /* -------- BLOB manual -------- */
  async getManual(id: number): Promise<Buffer> {
    const ficha = await this.repo.findOne({ where: { Id_FichaSAD: id } });
    if (!ficha || !ficha.Manual)
      throw new NotFoundException('Manual no encontrado');
    return ficha.Manual;
  }
}
