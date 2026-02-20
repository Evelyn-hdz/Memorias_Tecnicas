import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateAccessPointDto } from './dto/create-access_point.dto';
import { UpdateAccessPointDto } from './dto/update-access_point.dto';
import { AccessPoint } from './entities/access_point.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class AccessPointService {
  constructor(
    @InjectRepository(AccessPoint)
    private readonly repo: Repository<AccessPoint>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateAccessPointDto,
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
      IP_AP: dto.IP_AP,
      Nombre_host: dto.Nombre_host,
      Serie: dto.Serie,
      Usuario: dto.Usuario,
      Contrasena: dto.Contrasena,
      Acceso: dto.Acceso,
      Frecuencia: dto.Frecuencia,
      SSID: dto.SSID,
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

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};

    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_accessp: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_accessp: number) {
    const ap = await this.repo.findOne({
      where: { Id_accessp },
      relations: ['sucursal'],
    });

    if (!ap) throw new NotFoundException(`AccessPoint ${Id_accessp} no existe`);
    return ap;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateAccessPointDto,
    files?: {
      imagen?: Express.Multer.File[];
      manual?: Express.Multer.File[];
    },
  ) {
    const ap = await this.findOne(id);

    if (dto.IP_AP !== undefined) ap.IP_AP = dto.IP_AP;
    if (dto.Nombre_host !== undefined) ap.Nombre_host = dto.Nombre_host;
    if (dto.Serie !== undefined) ap.Serie = dto.Serie;
    if (dto.Usuario !== undefined) ap.Usuario = dto.Usuario;
    if (dto.Contrasena !== undefined) ap.Contrasena = dto.Contrasena;
    if (dto.Acceso !== undefined) ap.Acceso = dto.Acceso;
    if (dto.Frecuencia !== undefined) ap.Frecuencia = dto.Frecuencia;
    if (dto.SSID !== undefined) ap.SSID = dto.SSID;
    if (dto.Ubicacion !== undefined) ap.Ubicacion = dto.Ubicacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });

      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

      ap.sucursal = sucursal;
      ap.sucursal_id = sucursal.id;
    }

    if (files?.imagen?.[0]) {
      if (ap.ImagenPath && fs.existsSync(ap.ImagenPath)) {
        fs.unlinkSync(ap.ImagenPath);
      }
      ap.Imagen = fs.readFileSync(files.imagen[0].path);
      ap.ImagenPath = files.imagen[0].path;
    }

    if (files?.manual?.[0]) {
      if (ap.ManualPath && fs.existsSync(ap.ManualPath)) {
        fs.unlinkSync(ap.ManualPath);
      }
      ap.Manual = fs.readFileSync(files.manual[0].path);
      ap.ManualPath = files.manual[0].path;
    }

    return this.repo.save(ap);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const ap = await this.findOne(id);

    if (ap.ImagenPath && fs.existsSync(ap.ImagenPath)) {
      fs.unlinkSync(ap.ImagenPath);
    }
    if (ap.ManualPath && fs.existsSync(ap.ManualPath)) {
      fs.unlinkSync(ap.ManualPath);
    }

    await this.repo.remove(ap);
    return { message: 'Access Point eliminado correctamente' };
  }

  async getImagen(id: number): Promise<Buffer> {
    const ap = await this.repo.findOne({ where: { Id_accessp: id } });
    if (!ap || !ap.Imagen) throw new NotFoundException('Imagen no encontrada');
    return ap.Imagen;
  }

  async getManual(id: number): Promise<Buffer> {
    const ap = await this.repo.findOne({ where: { Id_accessp: id } });
    if (!ap || !ap.Manual) throw new NotFoundException('Manual no encontrado');
    return ap.Manual;
  }
}
