import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { FacturasSite } from './entities/factura.entity';
import { CreateFacturasSiteDto } from './dto/create-factura.dto';
import { UpdateFacturasSiteDto } from './dto/update-factura.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class FacturasSiteService {
  constructor(
    @InjectRepository(FacturasSite)
    private readonly repo: Repository<FacturasSite>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateFacturasSiteDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const sucursal = await this.sucursalRepo.findOne({
      where: { id: dto.sucursal_id },
    });
    if (!sucursal) throw new NotFoundException('Sucursal no encontrada');

    const entity = this.repo.create({
      NombreFS: dto.NombreFS,
      Observaciones: dto.Observaciones ?? null,
      Version: dto.Version,
      Fecha: dto.Fecha,

      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,

      sucursal_id: dto.sucursal_id,
      sucursal,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL opcional) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_Fact: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_Fact: number) {
    const factura = await this.repo.findOne({
      where: { Id_Fact },
      relations: ['sucursal'],
    });
    if (!factura) throw new NotFoundException(`Factura ${Id_Fact} no existe`);
    return factura;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateFacturasSiteDto,
    files?: { manual?: Express.Multer.File[] },
  ) {
    const factura = await this.findOne(id);

    if (dto.NombreFS !== undefined) factura.NombreFS = dto.NombreFS;
    if (dto.Observaciones !== undefined)
      factura.Observaciones = dto.Observaciones;
    if (dto.Version !== undefined) factura.Version = dto.Version;
    if (dto.Fecha !== undefined) factura.Fecha = dto.Fecha;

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
    const factura = await this.repo.findOne({ where: { Id_Fact: id } });
    if (!factura || !factura.Manual)
      throw new NotFoundException('Manual no encontrado');
    return factura.Manual;
  }
}
