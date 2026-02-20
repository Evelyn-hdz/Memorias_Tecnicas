import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { FacturaLicenciaServer } from './entities/factura.entity';
import { CreateFacturaLicenciaDto } from './dto/create-factura.dto';
import { UpdateFacturaLicenciaDto } from './dto/update-factura.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FacturasLicenciaService {
  constructor(
    @InjectRepository(FacturaLicenciaServer)
    private readonly repo: Repository<FacturaLicenciaServer>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFacturaLicenciaDto,
    files: { manual?: Express.Multer.File[] },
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
      Fecha_actualizacion: dto.Fecha_actualizacion ?? null,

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
      order: { Id_FactLS: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FactLS: number) {
    const fac = await this.repo.findOne({
      where: { Id_FactLS },
      relations: ['sucursal'],
    });
    if (!fac) throw new NotFoundException(`Factura ${Id_FactLS} no existe`);
    return fac;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFacturaLicenciaDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const fac = await this.findOne(id);

    if (dto.Nombre !== undefined) fac.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) fac.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      fac.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      fac.Fecha_actualizacion = dto.Fecha_actualizacion;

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
    return { message: 'Factura de licencia eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const fac = await this.repo.findOne({ where: { Id_FactLS: id } });
    if (!fac || !fac.Manual)
      throw new NotFoundException('Manual no encontrado');
    return fac.Manual;
  }
}
