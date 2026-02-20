import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { FacturasServidorAD } from './entities/factura.entity';
import { CreateFacturasServidorADDto } from './dto/create-factura.dto';
import { UpdateFacturasServidorADDto } from './dto/update-factura.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FacturasServidorADService {
  constructor(
    @InjectRepository(FacturasServidorAD)
    private readonly repo: Repository<FacturasServidorAD>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFacturasServidorADDto,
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
      order: { Id_FactSAD: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_FactSAD: number) {
    const factura = await this.repo.findOne({
      where: { Id_FactSAD },
      relations: ['sucursal'],
    });
    if (!factura)
      throw new NotFoundException(`Factura ${Id_FactSAD} no existe`);
    return factura;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFacturasServidorADDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const factura = await this.findOne(id);

    if (dto.Nombre !== undefined) factura.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) factura.Tipo = dto.Tipo;
    if (dto.Version_actual !== undefined)
      factura.Version_actual = dto.Version_actual;
    if (dto.Fecha_actualizacion !== undefined)
      factura.Fecha_actualizacion = dto.Fecha_actualizacion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      factura.sucursal = sucursal;
      factura.sucursal_id = sucursal.id;
    }

    if (files?.manual?.[0]) {
      if (factura.ManualPath && fs.existsSync(factura.ManualPath)) {
        fs.unlinkSync(factura.ManualPath);
      }
      factura.Manual = fs.readFileSync(files.manual[0].path);
      factura.ManualPath = files.manual[0].path;
    }

    return this.repo.save(factura);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const factura = await this.findOne(id);

    if (factura.ManualPath && fs.existsSync(factura.ManualPath)) {
      fs.unlinkSync(factura.ManualPath);
    }

    await this.repo.remove(factura);
    return { message: 'Factura eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const factura = await this.repo.findOne({ where: { Id_FactSAD: id } });
    if (!factura || !factura.Manual)
      throw new NotFoundException('Manual no encontrado');
    return factura.Manual;
  }
}
