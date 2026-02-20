import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateTabletaDto } from './dto/create-tableta.dto';
import { UpdateTabletaDto } from './dto/update-tableta.dto';
import { Tableta } from './entities/tableta.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class TabletasService {
  constructor(
    @InjectRepository(Tableta)
    private readonly repo: Repository<Tableta>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateTabletaDto) {
    let sucursal: Sucursal | undefined;
    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const entity = this.repo.create({
      Marca: dto.Marca,
      Modelo: dto.Modelo,
      Serie: dto.Serie,
      Color: dto.Color,
      HDD: dto.HDD,
      Memoria: dto.Memoria,
      Usuario: dto.Usuario,
      Cuenta: dto.Cuenta,
      Contrasena: dto.Contrasena,
      Factura: dto.Factura,
      Fecha: dto.Fecha,
      Proveedor: dto.Proveedor,
      Cubo: dto.Cubo,
      CableCarga: dto.CableCarga,
      PlumaTactil: dto.PlumaTactil,
      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL opcional) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_Tabletas: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Tabletas: number) {
    const t = await this.repo.findOne({
      where: { Id_Tabletas },
      relations: ['sucursal'],
    });
    if (!t) throw new NotFoundException(`Tableta ${Id_Tabletas} no existe`);
    return t;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateTabletaDto) {
    const t = await this.findOne(id);

    if (dto.Marca !== undefined) t.Marca = dto.Marca;
    if (dto.Modelo !== undefined) t.Modelo = dto.Modelo;
    if (dto.Serie !== undefined) t.Serie = dto.Serie;
    if (dto.Color !== undefined) t.Color = dto.Color;
    if (dto.HDD !== undefined) t.HDD = dto.HDD;
    if (dto.Memoria !== undefined) t.Memoria = dto.Memoria;
    if (dto.Usuario !== undefined) t.Usuario = dto.Usuario;
    if (dto.Cuenta !== undefined) t.Cuenta = dto.Cuenta;
    if (dto.Contrasena !== undefined) t.Contrasena = dto.Contrasena;
    if (dto.Factura !== undefined) t.Factura = dto.Factura;
    if (dto.Fecha !== undefined) t.Fecha = dto.Fecha;
    if (dto.Proveedor !== undefined) t.Proveedor = dto.Proveedor;
    if (dto.Cubo !== undefined) t.Cubo = dto.Cubo;
    if (dto.CableCarga !== undefined) t.CableCarga = dto.CableCarga;
    if (dto.PlumaTactil !== undefined) t.PlumaTactil = dto.PlumaTactil;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      t.sucursal = sucursal;
      t.sucursal_id = sucursal.id;
    }

    return this.repo.save(t);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const t = await this.findOne(id);
    await this.repo.remove(t);
    return { message: 'Tableta eliminada correctamente' };
  }
}
