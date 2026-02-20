import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { CreateFacturaRegDto } from './dto/create-factura_reg.dto';
import { UpdateFacturaRegDto } from './dto/update-factura_reg.dto';
import { FacturaReg } from './entities/factura_reg.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FacturaRegService {
  constructor(
    @InjectRepository(FacturaReg)
    private readonly repo: Repository<FacturaReg>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFacturaRegDto,
    files: {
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
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      Version_actual: dto.Version_actual ?? 1,
      Fecha_actualizacion:
        dto.Fecha_actualizacion ?? new Date().toISOString().slice(0, 10),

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
      order: { Id_FacDR: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FacDR: number) {
    const fac = await this.repo.findOne({
      where: { Id_FacDR },
      relations: ['sucursal'],
    });
    if (!fac) throw new NotFoundException(`FacturaReg ${Id_FacDR} no existe`);
    return fac;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFacturaRegDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const fac = await this.findOne(id);

    let versionBump = false;

    if (dto.Nombre !== undefined) fac.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) fac.Tipo = dto.Tipo;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      fac.sucursal = sucursal;
      fac.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (fac.ManualPath && fs.existsSync(fac.ManualPath)) {
        fs.unlinkSync(fac.ManualPath);
      }
      fac.Manual = fs.readFileSync(files.manual[0].path);
      fac.ManualPath = files.manual[0].path;
      versionBump = true;
    }

    // Si cambiamos el manual, subimos versión
    if (versionBump) {
      fac.Version_actual = (fac.Version_actual ?? 1) + 1;
    }

    // Actualizamos fecha en cualquier actualización
    fac.Fecha_actualizacion =
      dto.Fecha_actualizacion ?? new Date().toISOString().slice(0, 10);

    return this.repo.save(fac);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const fac = await this.findOne(id);

    if (fac.ManualPath && fs.existsSync(fac.ManualPath)) {
      fs.unlinkSync(fac.ManualPath);
    }

    await this.repo.remove(fac);
    return { message: 'Factura de regulador eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const fac = await this.repo.findOne({ where: { Id_FacDR: id } });
    if (!fac || !fac.Manual)
      throw new NotFoundException('Manual no encontrado');
    return fac.Manual;
  }
}
