import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateSwitchDto } from './dto/create-switch.dto';
import { UpdateSwitchDto } from './dto/update-switch.dto';
import { SwitchEntity } from './entities/switch.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class SwitchService {
  constructor(
    @InjectRepository(SwitchEntity)
    private readonly repo: Repository<SwitchEntity>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  async create(
    dto: CreateSwitchDto,
    files: {
      imagen?: Express.Multer.File[];
      manual?: Express.Multer.File[];
    },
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
      IP_SW: dto.IP_SW,
      Nombre_host: dto.Nombre_host,
      Serie: dto.Serie,
      Usuario: dto.Usuario,
      Contrasena: dto.Contrasena,
      Acceso: dto.Acceso,
      Ubicacion: dto.Ubicacion,

      Imagen: files?.imagen ? fs.readFileSync(files.imagen[0].path) : null,
      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,

      ImagenPath: files?.imagen ? files.imagen[0].path : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal: sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};

    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_switch: 'DESC' },
    });
  }

  async findOne(Id_switch: number) {
    const sw = await this.repo.findOne({
      where: { Id_switch },
      relations: ['sucursal'],
    });

    if (!sw) throw new NotFoundException(`Switch ${Id_switch} no existe`);
    return sw;
  }

  async update(
    id: number,
    dto: UpdateSwitchDto,
    files?: {
      imagen?: Express.Multer.File[];
      manual?: Express.Multer.File[];
    },
  ) {
    const sw = await this.findOne(id);

    if (dto.IP_SW !== undefined) sw.IP_SW = dto.IP_SW;
    if (dto.Nombre_host !== undefined) sw.Nombre_host = dto.Nombre_host;
    if (dto.Serie !== undefined) sw.Serie = dto.Serie;
    if (dto.Usuario !== undefined) sw.Usuario = dto.Usuario;
    if (dto.Contrasena !== undefined) sw.Contrasena = dto.Contrasena;
    if (dto.Acceso !== undefined) sw.Acceso = dto.Acceso;
    if (dto.Ubicacion !== undefined) sw.Ubicacion = dto.Ubicacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });

      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      sw.sucursal = sucursal;
      sw.sucursal_id = sucursal.id;
    }

    if (files?.imagen?.[0]) {
      if (sw.ImagenPath && fs.existsSync(sw.ImagenPath)) {
        fs.unlinkSync(sw.ImagenPath);
      }
      sw.Imagen = fs.readFileSync(files.imagen[0].path);
      sw.ImagenPath = files.imagen[0].path;
    }

    if (files?.manual?.[0]) {
      if (sw.ManualPath && fs.existsSync(sw.ManualPath)) {
        fs.unlinkSync(sw.ManualPath);
      }
      sw.Manual = fs.readFileSync(files.manual[0].path);
      sw.ManualPath = files.manual[0].path;
    }

    return this.repo.save(sw);
  }

  async remove(id: number) {
    const sw = await this.findOne(id);

    if (sw.ImagenPath && fs.existsSync(sw.ImagenPath)) {
      fs.unlinkSync(sw.ImagenPath);
    }
    if (sw.ManualPath && fs.existsSync(sw.ManualPath)) {
      fs.unlinkSync(sw.ManualPath);
    }

    await this.repo.remove(sw);
    return { message: 'Switch eliminado correctamente' };
  }

  async getImagen(id: number): Promise<Buffer> {
    const sw = await this.repo.findOne({ where: { Id_switch: id } });
    if (!sw || !sw.Imagen) throw new NotFoundException('Imagen no encontrada');
    return sw.Imagen;
  }

  async getManual(id: number): Promise<Buffer> {
    const sw = await this.repo.findOne({ where: { Id_switch: id } });
    if (!sw || !sw.Manual) throw new NotFoundException('Manual no encontrado');
    return sw.Manual;
  }
}
