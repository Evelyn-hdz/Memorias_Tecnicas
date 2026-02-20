/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import * as fs from 'fs';
import { FichaTec } from './entities/ficha_tec.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';
import { CreateFichaTecDto } from './dto/create-ficha_tec.dto';
import { UpdateFichaTecDto } from './dto/update-ficha_tec.dto';

@Injectable()
export class FichaTecService {
  constructor(
    @InjectRepository(FichaTec) private readonly repo: Repository<FichaTec>,
    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  async create(
    dto: CreateFichaTecDto,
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

    const manualPath = files?.manual?.[0]?.path || null;
    const manualBin = manualPath ? fs.readFileSync(manualPath) : null;

    const entity = this.repo.create({
      nombre: dto.nombre,
      descripcion: dto.descripcion,
      versionActual: dto.version,
      manual: manualBin,
      manualPath,
      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  async findAll(sucursal_id?: number) {
    const where: FindOptionsWhere<FichaTec> = {};
    if (sucursal_id && !isNaN(sucursal_id)) where.sucursal_id = sucursal_id;

    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { id: 'DESC' },
    });
  }

  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { id },
      relations: ['sucursal'],
    });
    if (!item) throw new NotFoundException(`ID ${id} no encontrado`);
    return item;
  }

  async update(
    id: number,
    dto: UpdateFichaTecDto,
    files: { manual?: Express.Multer.File[] } | undefined,
  ) {
    const item = await this.findOne(id);

    if (
      dto.nombre === undefined &&
      dto.descripcion === undefined &&
      dto.sucursal_id === undefined
    ) {
      throw new BadRequestException('No hay campos para actualizar');
    }

    if (dto.nombre !== undefined) item.nombre = dto.nombre;
    if (dto.descripcion !== undefined) item.descripcion = dto.descripcion;

    if (dto.sucursal_id !== undefined) {
      if (dto.sucursal_id === null) {
        item.sucursal = undefined;
        item.sucursal_id = undefined;
      } else {
        const suc = await this.sucursalRepo.findOne({
          where: { id: dto.sucursal_id },
        });
        if (!suc) throw new NotFoundException('Sucursal no encontrada');
        item.sucursal = suc;
        item.sucursal_id = suc.id;
      }
    }

    // Actualiza metadatos
    item.versionActual = (item.versionActual ?? 0) + 1;
    item.fechaActualizacion = new Date();

    await this.repo.save(item);
    return this.findOne(id);
  }

  async updateManual(id: number, files: { manual?: Express.Multer.File[] }) {
    const item = await this.repo.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Control de cambio no encontrado');

    if (!files?.manual?.length) {
      throw new BadRequestException('Debe adjuntar un archivo .docx');
    }

    // Limpia el archivo anterior si existía
    if (item.manualPath && fs.existsSync(item.manualPath)) {
      fs.unlinkSync(item.manualPath);
    }

    item.manualPath = files.manual[0].path;
    item.manual = fs.readFileSync(item.manualPath);

    // Actualiza metadatos
    item.versionActual = (item.versionActual ?? 0) + 1;
    item.fechaActualizacion = new Date();

    await this.repo.save(item);
    return { updated: true };
  }

  async remove(id: number) {
    const item = await this.repo.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Control de cambio no encontrado');

    if (item.manualPath && fs.existsSync(item.manualPath)) {
      fs.unlinkSync(item.manualPath);
    }

    await this.repo.remove(item);
    return { deleted: true };
  }

  async getManual(id: number) {
    const item = await this.repo.findOne({ where: { id } });
    if (!item || !item.manual) throw new NotFoundException('PDF no encontrado');
    return item.manual;
  }
}
