import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { ListadoNom } from './entities/listado_nom.entity';
import { CreateListadoNomDto } from './dto/create-listado_nom.dto';
import { UpdateListadoNomDto } from './dto/update-listado_nom.dto';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class ListadoNomService {
  constructor(
    @InjectRepository(ListadoNom)
    private readonly repo: Repository<ListadoNom>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateListadoNomDto,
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
      Nombre: dto.Nombre,
      Tipo: dto.Tipo,
      sucursal: sucursal,
      sucursal_id: dto.sucursal_id,
      Version_actual: dto.Version_actual ?? 1,
      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,
      // Fecha_actualizacion la pone la BD con default GETDATE();
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_LDNDE: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_LDNDE: number) {
    const item = await this.repo.findOne({
      where: { Id_LDNDE },
      relations: ['sucursal'],
    });

    if (!item) throw new NotFoundException(`ListadoNom ${Id_LDNDE} no existe`);
    return item;
  }

  /* -------- UPDATE -------- */
  async update(
    id: number,
    dto: UpdateListadoNomDto,
    files?: {
      manual?: Express.Multer.File[];
    },
  ) {
    const item = await this.findOne(id);

    if (dto.Nombre !== undefined) item.Nombre = dto.Nombre;
    if (dto.Tipo !== undefined) item.Tipo = dto.Tipo;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      item.sucursal_id = sucursal.id;
    }

    // Si suben nuevo manual: se borra el anterior del disco (si existe),
    // se incrementa la versión y se actualiza la fecha a hoy.
    if (files?.manual?.[0]) {
      if (item.ManualPath && fs.existsSync(item.ManualPath)) {
        fs.unlinkSync(item.ManualPath);
      }
      item.Manual = fs.readFileSync(files.manual[0].path);
      item.ManualPath = files.manual[0].path;

      item.Version_actual = (item.Version_actual ?? 1) + 1;
      // Forzamos fecha a hoy (en el formato que maneje TypeORM para date)
      item.Fecha_actualizacion = new Date().toISOString().slice(0, 10);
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
    return { message: 'Listado de nomenclatura eliminado correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.repo.findOne({ where: { Id_LDNDE: id } });
    if (!item || !item.Manual)
      throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
