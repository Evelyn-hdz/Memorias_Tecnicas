import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { EnlacesDeInternet } from './entities/enlaces_de_internet.entity';
import { CreateEnlacesDeInternetDto } from './dto/create-enlaces_de_internet.dto';
import { UpdateEnlacesDeInternetDto } from './dto/update-enlaces_de_internet.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class EnlacesDeInternetService {
  constructor(
    @InjectRepository(EnlacesDeInternet)
    private readonly repo: Repository<EnlacesDeInternet>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateEnlacesDeInternetDto,
    files: { imagen?: Express.Multer.File[]; manual?: Express.Multer.File[] },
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
      IP_Gateway: dto.IP_Gateway,
      Usuario: dto.Usuario,
      Contrasena: dto.Contrasena,
      Enlace: dto.Enlace,
      Tipo_de_servicio: dto.Tipo_de_servicio,
      MB_Bajada: dto.MB_Bajada,
      MB_Subida: dto.MB_Subida,
      Funcion: dto.Funcion,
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
      order: { Id_enlacesdi: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_enlacesdi: number) {
    const e = await this.repo.findOne({
      where: { Id_enlacesdi },
      relations: ['sucursal'],
    });
    if (!e) throw new NotFoundException(`Enlace ${Id_enlacesdi} no existe`);
    return e;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateEnlacesDeInternetDto,
    files?: { imagen?: Express.Multer.File[]; manual?: Express.Multer.File[] },
  ) {
    const e = await this.findOne(id);

    if (dto.IP_Gateway !== undefined) e.IP_Gateway = dto.IP_Gateway;
    if (dto.Usuario !== undefined) e.Usuario = dto.Usuario;
    if (dto.Contrasena !== undefined) e.Contrasena = dto.Contrasena;
    if (dto.Enlace !== undefined) e.Enlace = dto.Enlace;
    if (dto.Tipo_de_servicio !== undefined)
      e.Tipo_de_servicio = dto.Tipo_de_servicio;
    if (dto.MB_Bajada !== undefined) e.MB_Bajada = dto.MB_Bajada;
    if (dto.MB_Subida !== undefined) e.MB_Subida = dto.MB_Subida;
    if (dto.Funcion !== undefined) e.Funcion = dto.Funcion;
    if (dto.Ubicacion !== undefined) e.Ubicacion = dto.Ubicacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      e.sucursal = sucursal;
      e.sucursal_id = sucursal.id;
    }

    if (files?.imagen?.[0]) {
      if (e.ImagenPath && fs.existsSync(e.ImagenPath))
        fs.unlinkSync(e.ImagenPath);
      e.Imagen = fs.readFileSync(files.imagen[0].path);
      e.ImagenPath = files.imagen[0].path;
    }

    if (files?.manual?.[0]) {
      if (e.ManualPath && fs.existsSync(e.ManualPath))
        fs.unlinkSync(e.ManualPath);
      e.Manual = fs.readFileSync(files.manual[0].path);
      e.ManualPath = files.manual[0].path;
    }

    return this.repo.save(e);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const e = await this.findOne(id);

    if (e.ImagenPath && fs.existsSync(e.ImagenPath))
      fs.unlinkSync(e.ImagenPath);
    if (e.ManualPath && fs.existsSync(e.ManualPath))
      fs.unlinkSync(e.ManualPath);

    await this.repo.remove(e);
    return { message: 'Enlace eliminado correctamente' };
  }

  async getImagen(id: number): Promise<Buffer> {
    const e = await this.repo.findOne({ where: { Id_enlacesdi: id } });
    if (!e || !e.Imagen) throw new NotFoundException('Imagen no encontrada');
    return e.Imagen;
  }

  async getManual(id: number): Promise<Buffer> {
    const e = await this.repo.findOne({ where: { Id_enlacesdi: id } });
    if (!e || !e.Manual) throw new NotFoundException('Manual no encontrado');
    return e.Manual;
  }
}
