// src/telecomunicaciones/ficha_switch/ficha_switch.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { FichaSwitch } from './entities/ficha-switch.entity';
import { CreateFichaSwitchDto } from './dto/create-ficha-switch.dto';
import { UpdateFichaSwitchDto } from './dto/update-ficha-switch.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FichaSwitchService {
  constructor(
    @InjectRepository(FichaSwitch)
    private readonly repo: Repository<FichaSwitch>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  private hoy(): string {
    // yyyy-mm-dd
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }

  async create(
    dto: CreateFichaSwitchDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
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
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,
      Fecha_actualizacion: this.hoy(),
      sucursal,
      sucursal_id: dto.sucursal_id ?? null,
    });

    return this.repo.save(entity);
  }

  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_FichaSw: 'DESC' },
    });
  }

  async findOne(id: number) {
    const sw = await this.repo.findOne({
      where: { Id_FichaSw: id },
      relations: ['sucursal'],
    });
    if (!sw) throw new NotFoundException(`FichaSwitch ${id} no existe`);
    return sw;
  }

  async update(
    id: number,
    dto: UpdateFichaSwitchDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const sw = await this.findOne(id);

    if (dto.Nombre !== undefined) sw.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) sw.Tipo = dto.Tipo;

    if (dto.sucursal_id !== undefined) {
      if (dto.sucursal_id === null) {
        sw.sucursal = null;
        sw.sucursal_id = null;
      } else {
        const sucursal = await this.sucursalRepo.findOne({
          where: { id: dto.sucursal_id },
        });
        if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
        sw.sucursal = sucursal;
        sw.sucursal_id = sucursal.id;
      }
    }

    // Si suben un nuevo manual: borrar el antiguo, guardar el nuevo e incrementar versión.
    if (files?.manual?.[0]) {
      if (sw.ManualPath && fs.existsSync(sw.ManualPath)) {
        fs.unlinkSync(sw.ManualPath);
      }
      sw.Manual = fs.readFileSync(files.manual[0].path);
      sw.ManualPath = files.manual[0].path;
      sw.Version_actual = (sw.Version_actual ?? 1) + 1;
    }

    // Actualiza fecha siempre que se actualiza algo
    sw.Fecha_actualizacion = this.hoy();

    return this.repo.save(sw);
  }

  async remove(id: number) {
    const sw = await this.findOne(id);

    if (sw.ManualPath && fs.existsSync(sw.ManualPath)) {
      fs.unlinkSync(sw.ManualPath);
    }

    await this.repo.remove(sw);
    return { message: 'Ficha de Switch eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const sw = await this.repo.findOne({ where: { Id_FichaSw: id } });
    if (!sw || !sw.Manual) throw new NotFoundException('Manual no encontrado');
    return sw.Manual;
  }
}
