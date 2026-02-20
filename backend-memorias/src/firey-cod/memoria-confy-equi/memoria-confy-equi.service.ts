import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateMemoriaConfyEquiDto } from './dto/create-memoria-confy-equi.dto';
import { UpdateMemoriaConfyEquiDto } from './dto/update-memoria-confy-equi.dto';
import { MemoriaConfyEqui } from './entities/memoria-confy-equi.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class MemoriaConfyEquiService {
  constructor(
    @InjectRepository(MemoriaConfyEqui)
    private readonly repo: Repository<MemoriaConfyEqui>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateMemoriaConfyEquiDto,
    files: {
      manual?: Express.Multer.File[];
    },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const now = new Date();

    const entity = this.repo.create({
      nombre: dto.Nombre_memoria,
      descripcion: dto.Descripcion ?? null,
      versionActual: 1,
      fechaActualizacion: now,

      manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      manualPath: files?.manual ? files.manual[0].path : null,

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
      order: { id: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const me = await this.repo.findOne({
      where: { id },
      relations: ['sucursal'],
    });

    if (!me) throw new NotFoundException(`Memoria_Confy_Equi ${id} no existe`);
    return me;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateMemoriaConfyEquiDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const me = await this.findOne(id);

    let shouldBumpVersion = false;

    if (dto.Nombre_memoria !== undefined) {
      me.nombre = dto.Nombre_memoria;
      shouldBumpVersion = true; // puedes quitar esto si el nombre no debe versionar
    }
    if (dto.Descripcion !== undefined) {
      me.descripcion = dto.Descripcion ?? null;
      shouldBumpVersion = true;
    }

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      me.sucursal = sucursal;
      me.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (me.manualPath && fs.existsSync(me.manualPath)) {
        fs.unlinkSync(me.manualPath);
      }
      me.manual = fs.readFileSync(files.manual[0].path);
      me.manualPath = files.manual[0].path;
      shouldBumpVersion = true;
    }

    if (shouldBumpVersion) {
      me.versionActual = (me.versionActual ?? 1) + 1;
      me.fechaActualizacion = new Date();
    }

    return this.repo.save(me);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const me = await this.findOne(id);

    if (me.manualPath && fs.existsSync(me.manualPath)) {
      fs.unlinkSync(me.manualPath);
    }

    await this.repo.remove(me);
    return { message: 'Memoria_Confy_Equi eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const me = await this.repo.findOne({ where: { id } });
    if (!me || !me.manual) throw new NotFoundException('Manual no encontrado');
    return me.manual;
  }
}
