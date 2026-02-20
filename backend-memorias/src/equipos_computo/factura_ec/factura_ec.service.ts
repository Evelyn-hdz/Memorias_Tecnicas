import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { FacturaEc } from './entities/factura_ec.entity';
import { CreateFacturaEcDto } from './dto/create-factura_ec.dto';
import { UpdateFacturaEcDto } from './dto/update-factura_ec.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FacturaEcService {
  constructor(
    @InjectRepository(FacturaEc)
    private readonly repo: Repository<FacturaEc>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFacturaEcDto,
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

    const now = new Date();

    const entity = this.repo.create({
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,

      sucursal: sucursal,
      sucursal_id: dto.sucursal_id ?? null,

      Version_actual: dto.Version_actual ?? 1,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      Fecha_actualizacion: dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : now,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_FacDC: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FacDC: number) {
    const fac = await this.repo.findOne({
      where: { Id_FacDC },
      relations: ['sucursal'],
    });
    if (!fac) throw new NotFoundException(`FacturaEc ${Id_FacDC} no existe`);
    return fac;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFacturaEcDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const fac = await this.findOne(id);

    if (dto.Nombre !== undefined) fac.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) fac.Tipo = dto.Tipo;

    if (dto.sucursal_id !== undefined) {
      if (dto.sucursal_id === null) {
        fac.sucursal = undefined;
        fac.sucursal_id = null;
      } else {
        const suc = await this.sucursalRepo.findOne({
          where: { id: dto.sucursal_id },
        });
        if (!suc) throw new NotFoundException('Sucursal no encontrada');
        fac.sucursal = suc;
        fac.sucursal_id = suc.id;
      }
    }

    // Si suben un nuevo manual, incrementa versión y actualiza fecha
    if (files?.manual?.[0]) {
      if (fac.ManualPath && fs.existsSync(fac.ManualPath)) {
        fs.unlinkSync(fac.ManualPath);
      }
      fac.Manual = fs.readFileSync(files.manual[0].path);
      fac.ManualPath = files.manual[0].path;

      fac.Version_actual = (fac.Version_actual ?? 1) + 1;
      fac.Fecha_actualizacion = new Date();
    } else if (dto.Version_actual !== undefined) {
      fac.Version_actual = dto.Version_actual;
    }

    if (dto.Fecha_actualizacion !== undefined) {
      fac.Fecha_actualizacion = dto.Fecha_actualizacion
        ? new Date(dto.Fecha_actualizacion)
        : null;
    }

    return this.repo.save(fac);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const fac = await this.findOne(id);

    if (fac.ManualPath && fs.existsSync(fac.ManualPath)) {
      fs.unlinkSync(fac.ManualPath);
    }

    await this.repo.remove(fac);
    return { message: 'Factura EC eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const fac = await this.repo.findOne({ where: { Id_FacDC: id } });
    if (!fac || !fac.Manual)
      throw new NotFoundException('Manual no encontrado');
    return fac.Manual;
  }
}
