import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreatePoliticaAccesoCamDto } from './dto/create-politica-acceso-cam.dto';
import { UpdatePoliticaAccesoCamDto } from './dto/update-politica-acceso-cam.dto';
import { PoliticaAccesoCam } from './entities/politica-acceso-cam.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PoliticaAccesoCamService {
  constructor(
    @InjectRepository(PoliticaAccesoCam)
    private readonly repo: Repository<PoliticaAccesoCam>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreatePoliticaAccesoCamDto,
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
      Observaciones: dto.Observaciones ?? null,
      Version: dto.Version,
      Fecha: new Date(dto.Fecha),

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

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
      order: { Id_politicaCAM: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_politicaCAM: number) {
    const item = await this.repo.findOne({
      where: { Id_politicaCAM },
      relations: ['sucursal'],
    });
    if (!item) {
      throw new NotFoundException(`Política ${Id_politicaCAM} no existe`);
    }
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdatePoliticaAccesoCamDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const item = await this.findOne(id);

    if (dto.Nombre !== undefined) item.Nombre = dto.Nombre;
    if (dto.Observaciones !== undefined) item.Observaciones = dto.Observaciones;
    if (dto.Version !== undefined) item.Version = dto.Version;
    if (dto.Fecha !== undefined) item.Fecha = new Date(dto.Fecha);

    if (dto.sucursal_id !== undefined) {
      if (dto.sucursal_id === (null as any)) {
        item.sucursal = undefined;
        item.sucursal_id = undefined;
      } else {
        const sucursal = await this.sucursalRepo.findOne({
          where: { id: dto.sucursal_id },
        });
        if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
        item.sucursal = sucursal;
        item.sucursal_id = sucursal.id;
      }
    }

    if (files?.manual?.[0]) {
      if (item.ManualPath && fs.existsSync(item.ManualPath)) {
        fs.unlinkSync(item.ManualPath);
      }
      item.Manual = fs.readFileSync(files.manual[0].path);
      item.ManualPath = files.manual[0].path;
    }

    return this.repo.save(item);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const item = await this.findOne(id);

    if (item.ManualPath && fs.existsSync(item.ManualPath)) {
      fs.unlinkSync(item.ManualPath);
    }

    await this.repo.remove(item);
    return { message: 'Política de acceso CAM eliminada correctamente' };
  }

  /* -------- GET MANUAL (BINARIO) -------- */
  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_politicaCAM: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
