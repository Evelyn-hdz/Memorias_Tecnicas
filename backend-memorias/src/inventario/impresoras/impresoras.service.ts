// src/telecomunicaciones/impresoras/impresoras.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateImpresoraDto } from './dto/create-impresora.dto';
import { UpdateImpresoraDto } from './dto/update-impresora.dto';
import { Impresora } from './entities/impresora.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class ImpresorasService {
  constructor(
    @InjectRepository(Impresora)
    private readonly repo: Repository<Impresora>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateImpresoraDto) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const entity = this.repo.create({
      Modelo: dto.Modelo,
      Area: dto.Area,
      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (opcional por sucursal) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};

    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_Impre: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Impre: number) {
    const imp = await this.repo.findOne({
      where: { Id_Impre },
      relations: ['sucursal'],
    });

    if (!imp) throw new NotFoundException(`Impresora ${Id_Impre} no existe`);
    return imp;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateImpresoraDto) {
    const imp = await this.findOne(id);

    if (dto.Modelo !== undefined) imp.Modelo = dto.Modelo;
    if (dto.Area !== undefined) imp.Area = dto.Area;

    if (dto.sucursal_id !== undefined) {
      if (dto.sucursal_id === null) {
        // desvincular
        imp.sucursal = undefined;
        imp.sucursal_id = null as unknown as number;
      } else {
        const sucursal = await this.sucursalRepo.findOne({
          where: { id: dto.sucursal_id },
        });
        if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

        imp.sucursal = sucursal;
        imp.sucursal_id = sucursal.id;
      }
    }

    return this.repo.save(imp);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const imp = await this.findOne(id);
    await this.repo.remove(imp);
    return { message: 'Impresora eliminada correctamente' };
  }
}
