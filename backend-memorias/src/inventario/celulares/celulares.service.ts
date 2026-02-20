// src/telecomunicaciones/celulares/celulares.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateCelularDto } from './dto/create-celulare.dto';
import { UpdateCelularDto } from './dto/update-celulare.dto';
import { Celular } from './entities/celulare.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class CelularesService {
  constructor(
    @InjectRepository(Celular)
    private readonly repo: Repository<Celular>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateCelularDto,
    files: {
      imagen?: Express.Multer.File[];
      manual?: Express.Multer.File[];
    },
  ) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id }, // asumiendo que tu entidad Sucursal expone 'id'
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

      Imagen: files?.imagen ? fs.readFileSync(files.imagen[0].path) : null,
      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,

      ImagenPath: files?.imagen ? files.imagen[0].path : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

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
      order: { Id_Celular: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Celular: number) {
    const cel = await this.repo.findOne({
      where: { Id_Celular },
      relations: ['sucursal'],
    });
    if (!cel) throw new NotFoundException(`Celular ${Id_Celular} no existe`);
    return cel;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateCelularDto,
    files?: {
      imagen?: Express.Multer.File[];
      manual?: Express.Multer.File[];
    },
  ) {
    const cel = await this.findOne(id);

    if (dto.Marca !== undefined) cel.Marca = dto.Marca;
    if (dto.Modelo !== undefined) cel.Modelo = dto.Modelo;
    if (dto.Serie !== undefined) cel.Serie = dto.Serie;
    if (dto.Color !== undefined) cel.Color = dto.Color;
    if (dto.HDD !== undefined) cel.HDD = dto.HDD;
    if (dto.Memoria !== undefined) cel.Memoria = dto.Memoria;
    if (dto.Usuario !== undefined) cel.Usuario = dto.Usuario;
    if (dto.Cuenta !== undefined) cel.Cuenta = dto.Cuenta;
    if (dto.Contrasena !== undefined) cel.Contrasena = dto.Contrasena;
    if (dto.Factura !== undefined) cel.Factura = dto.Factura;
    if (dto.Fecha !== undefined) cel.Fecha = dto.Fecha;
    if (dto.Proveedor !== undefined) cel.Proveedor = dto.Proveedor;
    if (dto.Cubo !== undefined) cel.Cubo = dto.Cubo;
    if (dto.CableCarga !== undefined) cel.CableCarga = dto.CableCarga;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      cel.sucursal = sucursal;
      cel.sucursal_id = sucursal.id;
    }

    if (files?.imagen?.[0]) {
      if (cel.ImagenPath && fs.existsSync(cel.ImagenPath)) {
        fs.unlinkSync(cel.ImagenPath);
      }
      cel.Imagen = fs.readFileSync(files.imagen[0].path);
      cel.ImagenPath = files.imagen[0].path;
    }

    if (files?.manual?.[0]) {
      if (cel.ManualPath && fs.existsSync(cel.ManualPath)) {
        fs.unlinkSync(cel.ManualPath);
      }
      cel.Manual = fs.readFileSync(files.manual[0].path);
      cel.ManualPath = files.manual[0].path;
    }

    return this.repo.save(cel);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const cel = await this.findOne(id);

    if (cel.ImagenPath && fs.existsSync(cel.ImagenPath)) {
      fs.unlinkSync(cel.ImagenPath);
    }
    if (cel.ManualPath && fs.existsSync(cel.ManualPath)) {
      fs.unlinkSync(cel.ManualPath);
    }

    await this.repo.remove(cel);
    return { message: 'Celular eliminado correctamente' };
  }

  async getImagen(id: number): Promise<Buffer> {
    const cel = await this.repo.findOne({ where: { Id_Celular: id } });
    if (!cel || !cel.Imagen)
      throw new NotFoundException('Imagen no encontrada');
    return cel.Imagen;
  }

  async getManual(id: number): Promise<Buffer> {
    const cel = await this.repo.findOne({ where: { Id_Celular: id } });
    if (!cel || !cel.Manual)
      throw new NotFoundException('Documento no encontrado');
    return cel.Manual;
  }
}
