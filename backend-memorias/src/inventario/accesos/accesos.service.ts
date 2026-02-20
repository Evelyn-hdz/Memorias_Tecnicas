import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateAccesosDto } from './dto/create-acceso.dto';
import { UpdateAccesosDto } from './dto/update-acceso.dto';
import { Accesos } from './entities/acceso.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class AccesosService {
  constructor(
    @InjectRepository(Accesos)
    private readonly repo: Repository<Accesos>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateAccesosDto) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const entity = this.repo.create({
      Aplicacion: dto.Aplicacion,
      Direccion: dto.Direccion,
      Usuario: dto.Usuario,
      Contrasena: dto.Contrasena,
      Observaciones: dto.Observaciones ?? undefined,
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
      order: { Id_Accesos: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Accesos: number) {
    const acceso = await this.repo.findOne({
      where: { Id_Accesos },
      relations: ['sucursal'],
    });

    if (!acceso) throw new NotFoundException(`Acceso ${Id_Accesos} no existe`);
    return acceso;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateAccesosDto) {
    const acceso = await this.findOne(id);

    if (dto.Aplicacion !== undefined) acceso.Aplicacion = dto.Aplicacion;
    if (dto.Direccion !== undefined) acceso.Direccion = dto.Direccion;
    if (dto.Usuario !== undefined) acceso.Usuario = dto.Usuario;
    if (dto.Contrasena !== undefined) acceso.Contrasena = dto.Contrasena;
    if (dto.Observaciones !== undefined)
      acceso.Observaciones = dto.Observaciones;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      acceso.sucursal = sucursal;
      acceso.sucursal_id = sucursal.id;
    }

    return this.repo.save(acceso);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const acceso = await this.findOne(id);
    await this.repo.remove(acceso);
    return { message: 'Acceso eliminado correctamente' };
  }
}
