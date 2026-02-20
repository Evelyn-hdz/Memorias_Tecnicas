import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateCorreoDto } from './dto/create-correo.dto';
import { UpdateCorreoDto } from './dto/update-correo.dto';
import { Correo } from './entities/correo.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class CorreosService {
  constructor(
    @InjectRepository(Correo)
    private readonly repo: Repository<Correo>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreateCorreoDto) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!found) throw new NotFoundException('Sucursal no encontrada');
      sucursal = found;
    }

    const entity = this.repo.create({
      Correo: dto.Correo,
      Contrasena: dto.Contrasena,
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
      order: { Id_Correo: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Correo: number) {
    const correo = await this.repo.findOne({
      where: { Id_Correo },
      relations: ['sucursal'],
    });

    if (!correo) throw new NotFoundException(`Correo ${Id_Correo} no existe`);
    return correo;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdateCorreoDto) {
    const correo = await this.findOne(id);

    if (dto.Correo !== undefined) correo.Correo = dto.Correo;
    if (dto.Contrasena !== undefined) correo.Contrasena = dto.Contrasena;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });

      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      correo.sucursal = sucursal;
      correo.sucursal_id = sucursal.id;
    }

    return this.repo.save(correo);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const correo = await this.findOne(id);
    await this.repo.remove(correo);
    return { message: 'Correo eliminado correctamente' };
  }
}
