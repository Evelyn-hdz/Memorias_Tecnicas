import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { MemoriaConf } from './entities/memoria_conf.entity';
import { CreateMemoriaConfDto } from './dto/create-memoria_conf.dto';
import { UpdateMemoriaConfDto } from './dto/update-memoria_conf.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MemoriaConfService {
  constructor(
    @InjectRepository(MemoriaConf)
    private repo: Repository<MemoriaConf>,

    @InjectRepository(Sucursal)
    private sucursalRepo: Repository<Sucursal>,
  ) {}

  async create(
    dto: CreateMemoriaConfDto,
    files: { manual?: Express.Multer.File[] },
  ) {
    let sucursal: Sucursal | undefined;

    if (dto.sucursal_id != null) {
      const found = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });

      if (!found) {
        throw new NotFoundException('Sucursal no encontrada');
      }

      sucursal = found; // ✅ aquí ya no hay null
    }

    const entity = this.repo.create({
      nombre: dto.nombre,
      descripcion: dto.descripcion,
      version: dto.version,

      manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      manual_path: files?.manual ? files.manual[0].path : null,

      sucursal: sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  findAll(sucursal_id?: number) {
    return this.repo.find({
      where: sucursal_id ? { sucursal_id } : {},
      relations: ['sucursal'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const mc = await this.repo.findOne({ where: { id } });
    if (!mc) throw new NotFoundException(`Memoria_conf ${id} no existe`);
    return mc;
  }

  async update(
    id: number,
    dto: UpdateMemoriaConfDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const mc = await this.findOne(id);

    if (dto.nombre !== undefined) mc.nombre = dto.nombre;
    if (dto.descripcion !== undefined) mc.descripcion = dto.descripcion;
    if (dto.version !== undefined) mc.version = dto.version;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      mc.sucursal = sucursal;
      mc.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (mc.manual_path && fs.existsSync(mc.manual_path)) {
        fs.unlinkSync(mc.manual_path);
      }
      mc.manual = fs.readFileSync(files.manual[0].path);
      mc.manual_path = files.manual[0].path;
    }

    return this.repo.save(mc);
  }

  async remove(id: number) {
    const mc = await this.findOne(id);

    if (mc.manual_path && fs.existsSync(mc.manual_path)) {
      fs.unlinkSync(mc.manual_path);
    }

    await this.repo.remove(mc);
    return { message: 'Memoria_conf eliminada' };
  }

  async getManual(id: number): Promise<Buffer> {
    const mc = await this.findOne(id);
    if (!mc.manual) throw new NotFoundException('Manual no encontrado');
    return mc.manual;
  }
}
