// src/telecomunicaciones/cuentas_office/cuentas_office.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateCuentasOfficeDto } from './dto/create-cuentas_office.dto';
import { UpdateCuentasOfficeDto } from './dto/update-cuentas_office.dto';
import { CuentasOffice } from './entities/cuentas_office.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class CuentasOfficeService {
  constructor(
    @InjectRepository(CuentasOffice)
    private readonly repo: Repository<CuentasOffice>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateCuentasOfficeDto) {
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
      Departamento: dto.Departamento,
      Correo: dto.Correo,
      Contrasena: dto.Contrasena,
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
      order: { Id_cuentaoff: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_cuentaoff: number) {
    const account = await this.repo.findOne({
      where: { Id_cuentaoff },
      relations: ['sucursal'],
    });
    if (!account)
      throw new NotFoundException(`Cuenta Office ${Id_cuentaoff} no existe`);
    return account;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateCuentasOfficeDto) {
    const account = await this.findOne(id);

    if (dto.Nombre !== undefined) account.Nombre = dto.Nombre;
    if (dto.Departamento !== undefined) account.Departamento = dto.Departamento;
    if (dto.Correo !== undefined) account.Correo = dto.Correo;
    if (dto.Contrasena !== undefined) account.Contrasena = dto.Contrasena;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      account.sucursal = sucursal;
      account.sucursal_id = sucursal.id;
    }

    return this.repo.save(account);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const account = await this.findOne(id);
    await this.repo.remove(account);
    return { message: 'Cuenta Office eliminada correctamente' };
  }
}
