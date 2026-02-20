// src/telecomunicaciones/aterrizar_rack/aterrizar_rack.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateAterrizarRackDto } from './dto/create-aterrizaje-rack.dto';
import { UpdateAterrizarRackDto } from './dto/update-aterrizaje-rack.dto';
import { AterrizarRack } from './entities/aterrizaje-rack.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class AterrizarRackService {
  constructor(
    @InjectRepository(AterrizarRack)
    private readonly repo: Repository<AterrizarRack>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateAterrizarRackDto,
    files?: {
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
      NombreRack: dto.NombreRack,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual, // si viene undefined, BD aplica DEFAULT=1
      Fecha_actualizada: dto.Fecha_actualizada ?? null,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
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
      order: { Id_Rack: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Rack: number) {
    const rack = await this.repo.findOne({
      where: { Id_Rack },
      relations: ['sucursal'],
    });
    if (!rack) throw new NotFoundException(`Rack ${Id_Rack} no existe`);
    return rack;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateAterrizarRackDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const rack = await this.findOne(id);

    if (dto.NombreRack !== undefined) rack.NombreRack = dto.NombreRack;
    if (dto.Tipo !== undefined) rack.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      rack.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizada !== undefined)
      rack.Fecha_actualizada = dto.Fecha_actualizada;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      rack.sucursal = sucursal;
      rack.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (rack.ManualPath && fs.existsSync(rack.ManualPath)) {
        fs.unlinkSync(rack.ManualPath);
      }
      rack.Manual = fs.readFileSync(files.manual[0].path);
      rack.ManualPath = files.manual[0].path;
    }

    return this.repo.save(rack);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const rack = await this.findOne(id);

    if (rack.ManualPath && fs.existsSync(rack.ManualPath)) {
      fs.unlinkSync(rack.ManualPath);
    }

    await this.repo.remove(rack);
    return { message: 'Aterrizar Rack eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const rack = await this.repo.findOne({ where: { Id_Rack: id } });
    if (!rack || !rack.Manual)
      throw new NotFoundException('Manual no encontrado');
    return rack.Manual;
  }
}
