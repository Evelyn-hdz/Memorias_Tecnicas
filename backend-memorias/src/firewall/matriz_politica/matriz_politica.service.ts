// src/firewall/matriz_politica/matriz_politica.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateMatrizPoliticaDto } from './dto/create-matriz_politica.dto';
import { UpdateMatrizPoliticaDto } from './dto/update-matriz_politica.dto';
import { MatrizPolitica } from './entities/matriz_politica.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MatrizPoliticaService {
  constructor(
    @InjectRepository(MatrizPolitica)
    private readonly repo: Repository<MatrizPolitica>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateMatrizPoliticaDto,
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
      nombre: dto.nombre,
      descripcion: dto.descripcion,
      version: dto.version,
      fecha: new Date(dto.fecha),

      manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      manual_path: files?.manual ? files.manual[0].path : null,

      sucursal: sucursal,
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
      order: { id: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const mp = await this.repo.findOne({
      where: { id },
      relations: ['sucursal'],
    });

    if (!mp) throw new NotFoundException(`Matriz_politica ${id} no existe`);
    return mp;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateMatrizPoliticaDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const mp = await this.findOne(id);

    if (dto.nombre !== undefined) mp.nombre = dto.nombre;
    if (dto.descripcion !== undefined) mp.descripcion = dto.descripcion;
    if (dto.version !== undefined) mp.version = dto.version;
    if (dto.fecha !== undefined) mp.fecha = new Date(dto.fecha);

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      mp.sucursal = sucursal;
      mp.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (mp.manual_path && fs.existsSync(mp.manual_path)) {
        fs.unlinkSync(mp.manual_path);
      }
      mp.manual = fs.readFileSync(files.manual[0].path);
      mp.manual_path = files.manual[0].path;
    }

    return this.repo.save(mp);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const mp = await this.findOne(id);

    if (mp.manual_path && fs.existsSync(mp.manual_path)) {
      fs.unlinkSync(mp.manual_path);
    }

    await this.repo.remove(mp);
    return { message: 'Matriz de política eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const mp = await this.repo.findOne({ where: { id } });
    if (!mp || !mp.manual) throw new NotFoundException('Manual no encontrado');
    return mp.manual;
  }
}
