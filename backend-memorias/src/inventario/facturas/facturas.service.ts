import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Factura } from './entities/factura.entity';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FacturasService {
  constructor(
    @InjectRepository(Factura)
    private readonly repo: Repository<Factura>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateFacturaDto) {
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
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_Factura: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const factura = await this.repo.findOne({
      where: { Id_Factura: id },
      relations: ['sucursal'],
    });
    if (!factura) throw new NotFoundException(`Factura ${id} no existe`);
    return factura;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateFacturaDto) {
    const factura = await this.findOne(id);

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      factura.sucursal = sucursal;
      factura.sucursal_id = sucursal.id;
    }

    // Actualiza solo campos provistos
    Object.assign(factura, {
      Tipo: dto.Tipo ?? factura.Tipo,
      Marca: dto.Marca ?? factura.Marca,
      Modelo: dto.Modelo ?? factura.Modelo,
      Serie: dto.Serie ?? factura.Serie,
      Procesador: dto.Procesador ?? factura.Procesador,
      Memoria: dto.Memoria ?? factura.Memoria,
      DD: dto.DD ?? factura.DD,
      InicioGarantia: dto.InicioGarantia ?? factura.InicioGarantia,
      Factura: dto.Factura ?? factura.Factura,
      Fecha: dto.Fecha ?? factura.Fecha,
      Proveedor: dto.Proveedor ?? factura.Proveedor,
    });

    return this.repo.save(factura);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const factura = await this.findOne(id);
    await this.repo.remove(factura);
    return { message: 'Factura eliminada correctamente' };
  }
}
