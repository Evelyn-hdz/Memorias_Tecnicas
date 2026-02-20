import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateTelefonosExtDto } from './dto/create-telefonos_ext.dto';
import { UpdateTelefonosExtDto } from './dto/update-telefonos_ext.dto';
import { TelefonosExt } from './entities/telefonos_ext.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class TelefonosExtService {
  constructor(
    @InjectRepository(TelefonosExt)
    private readonly repo: Repository<TelefonosExt>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateTelefonosExtDto) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const entity = this.repo.create({
      IP: dto.IP,
      No_Ext: dto.No_Ext,
      Usuario: dto.Usuario,
      Area: dto.Area,
      Marca: dto.Marca,
      Modelo: dto.Modelo,
      Tipo: dto.Tipo,
      NumeroSerie: dto.NumeroSerie,
      Activo: dto.Activo,
      Comentarios: dto.Comentarios,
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
      order: { Id_Ext: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Ext: number) {
    const tel = await this.repo.findOne({
      where: { Id_Ext },
      relations: ['sucursal'],
    });

    if (!tel) throw new NotFoundException(`TelefonoExt ${Id_Ext} no existe`);
    return tel;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateTelefonosExtDto) {
    const tel = await this.findOne(id);

    if (dto.IP !== undefined) tel.IP = dto.IP;
    if (dto.No_Ext !== undefined) tel.No_Ext = dto.No_Ext;
    if (dto.Usuario !== undefined) tel.Usuario = dto.Usuario;
    if (dto.Area !== undefined) tel.Area = dto.Area;
    if (dto.Marca !== undefined) tel.Marca = dto.Marca;
    if (dto.Modelo !== undefined) tel.Modelo = dto.Modelo;
    if (dto.Tipo !== undefined) tel.Tipo = dto.Tipo;
    if (dto.NumeroSerie !== undefined) tel.NumeroSerie = dto.NumeroSerie;
    if (dto.Activo !== undefined) tel.Activo = dto.Activo;
    if (dto.Comentarios !== undefined) tel.Comentarios = dto.Comentarios;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      tel.sucursal = sucursal;
      tel.sucursal_id = sucursal.id;
    }

    return this.repo.save(tel);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const tel = await this.findOne(id);
    await this.repo.remove(tel);
    return { message: 'Teléfono de extensión eliminado correctamente' };
  }
}
