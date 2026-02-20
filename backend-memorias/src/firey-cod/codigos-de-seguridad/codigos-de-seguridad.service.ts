// src/telecomunicaciones/codigos-de-seguridad/codigos-de-seguridad.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CodigosDeSeguridadEntity } from './entities/codigos-de-seguridad.entity';
import { CreateCodigosDeSeguridadDto } from './dto/create-codigos-de-seguridad.dto';
import { UpdateCodigosDeSeguridadDto } from './dto/update-codigos-de-seguridad.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class CodigosDeSeguridadService {
  constructor(
    @InjectRepository(CodigosDeSeguridadEntity)
    private readonly repo: Repository<CodigosDeSeguridadEntity>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateCodigosDeSeguridadDto) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const entity = this.repo.create({
      Equipo: dto.Equipo,
      Marca: dto.Marca,
      Modelo: dto.Modelo,
      Serie: dto.Serie,
      Ip: dto.Ip,
      EXT: dto.EXT,
      DID: dto.DID,
      Usuario: dto.Usuario,
      sucursal,
      sucursal_id: dto.sucursal_id ?? null,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_codigosdS: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { Id_codigosdS: id },
      relations: ['sucursal'],
    });
    if (!item)
      throw new NotFoundException(`Código de seguridad ${id} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateCodigosDeSeguridadDto) {
    const item = await this.findOne(id);

    if (dto.Equipo !== undefined) item.Equipo = dto.Equipo;
    if (dto.Marca !== undefined) item.Marca = dto.Marca;
    if (dto.Modelo !== undefined) item.Modelo = dto.Modelo;
    if (dto.Serie !== undefined) item.Serie = dto.Serie;
    if (dto.Ip !== undefined) item.Ip = dto.Ip;
    if (dto.EXT !== undefined) item.EXT = dto.EXT;
    if (dto.DID !== undefined) item.DID = dto.DID;
    if (dto.Usuario !== undefined) item.Usuario = dto.Usuario;

    if (dto.sucursal_id !== undefined) {
      if (dto.sucursal_id === (null as any)) {
        item.sucursal = null;
        item.sucursal_id = null;
      } else {
        const sucursal = await this.sucursalRepo.findOne({
          where: { id: dto.sucursal_id },
        });
        if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
        item.sucursal = sucursal;
        item.sucursal_id = sucursal.id;
      }
    }

    return this.repo.save(item);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const item = await this.findOne(id);
    await this.repo.remove(item);
    return { message: 'Código de seguridad eliminado correctamente' };
  }
}
