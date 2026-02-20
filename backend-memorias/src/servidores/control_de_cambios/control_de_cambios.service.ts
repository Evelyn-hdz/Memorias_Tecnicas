// src/control_de_cambios/control_de_cambios.service.ts
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { ControlDeCambioEntity } from './entities/control_de_cambio.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity'; // unificado
import { CreateControlDeCambioDto } from './dto/create-control_de_cambio.dto';
import { UpdateControlDeCambioDto } from './dto/update-control_de_cambio.dto';
import * as fs from 'fs';

@Injectable()
export class ControlDeCambiosService {
  constructor(
    @InjectRepository(ControlDeCambioEntity)
    private readonly repo: Repository<ControlDeCambioEntity>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(
    dto: CreateControlDeCambioDto,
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

    const manualPath = files?.manual ? files.manual[0].path : null;
    const manualBin = manualPath ? fs.readFileSync(manualPath) : null;

    const entity = this.repo.create({
      nombre: dto.Nombre_cdc,
      tipo: dto.Tipo_cdc,
      // versionActual y fechaActualizacion salen del default del Entity
      manual: manualBin,
      manualPath,
      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  /* -------- READ ALL (POR SUCURSAL) -------- */
  async findAll(sucursal_id?: number) {
    const where: FindOptionsWhere<ControlDeCambioEntity> = {};
    if (sucursal_id) where.sucursal_id = sucursal_id;

    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { id: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(id: number) {
    const cdc = await this.repo.findOne({
      where: { id },
      relations: ['sucursal'],
    });
    if (!cdc)
      throw new NotFoundException(`Control de cambio ${id} no encontrado`);
    return cdc;
  }

  /* -------- UPDATE CAMPOS -------- */
  async update(id: number, dto: UpdateControlDeCambioDto) {
    const cdc = await this.findOne(id);

    if (
      dto.Nombre_cdc === undefined &&
      dto.Tipo_cdc === undefined &&
      dto.sucursal_id === undefined
    ) {
      throw new BadRequestException('No hay campos para actualizar');
    }

    if (dto.Nombre_cdc !== undefined) cdc.nombre = dto.Nombre_cdc;
    if (dto.Tipo_cdc !== undefined) cdc.tipo = dto.Tipo_cdc;

    if (dto.sucursal_id !== undefined) {
      if (dto.sucursal_id === null) {
        cdc.sucursal = undefined;
        cdc.sucursal_id = undefined;
      } else {
        const suc = await this.sucursalRepo.findOne({
          where: { id: dto.sucursal_id },
        });
        if (!suc) throw new NotFoundException('Sucursal no encontrada');
        cdc.sucursal = suc;
        cdc.sucursal_id = suc.id;
      }
    }

    // Actualiza metadatos
    cdc.versionActual = (cdc.versionActual ?? 0) + 1;
    cdc.fechaActualizacion = new Date();

    await this.repo.save(cdc);
    return this.findOne(id);
  }

  /* -------- UPDATE MANUAL (DOCX) -------- */
  async updateManual(id: number, files: { manual?: Express.Multer.File[] }) {
    const cdc = await this.repo.findOne({ where: { id } });
    if (!cdc) throw new NotFoundException('Control de cambio no encontrado');

    if (!files?.manual?.length) {
      throw new BadRequestException('Debe adjuntar un archivo .docx');
    }

    // Limpia el archivo anterior si existía
    if (cdc.manualPath && fs.existsSync(cdc.manualPath)) {
      fs.unlinkSync(cdc.manualPath);
    }

    cdc.manualPath = files.manual[0].path;
    cdc.manual = fs.readFileSync(cdc.manualPath);

    // Actualiza metadatos
    cdc.versionActual = (cdc.versionActual ?? 0) + 1;
    cdc.fechaActualizacion = new Date();

    await this.repo.save(cdc);
    return { updated: true };
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const cdc = await this.repo.findOne({ where: { id } });
    if (!cdc) throw new NotFoundException('Control de cambio no encontrado');

    if (cdc.manualPath && fs.existsSync(cdc.manualPath)) {
      fs.unlinkSync(cdc.manualPath);
    }

    await this.repo.remove(cdc);
    return { deleted: true };
  }

  async getManual(id: number): Promise<Buffer> {
    const cdc = await this.repo.findOne({ where: { id } });
    if (!cdc || !cdc.manual)
      throw new NotFoundException('Manual no encontrado');
    return cdc.manual;
  }
}
