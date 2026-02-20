// src/inventario_general/inventario_general.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';

import { CreateInventarioGeneralDto } from './dto/create-inventario_general.dto';
import { UpdateInventarioGeneralDto } from './dto/update-inventario_general.dto';
import { InventarioGeneral } from './entities/inventario_general.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class InventarioGeneralService {
  constructor(
    @InjectRepository(InventarioGeneral)
    private readonly repo: Repository<InventarioGeneral>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateInventarioGeneralDto) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const entity = this.repo.create({
      ...dto,
      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where: FindOptionsWhere<InventarioGeneral> = {};
    if (sucursal_id) where.sucursal_id = sucursal_id;

    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_Inv: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Inv: number) {
    const inv = await this.repo.findOne({
      where: { Id_Inv },
      relations: ['sucursal'],
    });
    if (!inv) throw new NotFoundException(`Inventario ${Id_Inv} no existe`);
    return inv;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateInventarioGeneralDto) {
    const inv = await this.findOne(id);

    // Campos simples
    for (const key of Object.keys(
      dto,
    ) as (keyof UpdateInventarioGeneralDto)[]) {
      if (key !== 'sucursal_id' && dto[key] !== undefined) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        (inv as any)[key] = dto[key];
      }
    }

    // FK sucursal
    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      inv.sucursal = sucursal;
      inv.sucursal_id = sucursal.id;
    }

    return this.repo.save(inv);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const inv = await this.findOne(id);
    await this.repo.remove(inv);
    return { message: 'Registro de inventario eliminado correctamente' };
  }
}
