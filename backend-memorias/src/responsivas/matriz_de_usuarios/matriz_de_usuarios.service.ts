// src/matriz_de_usuarios/matriz_de_usuarios.service.ts
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';

import { MatrizUsuarios } from './entities/matriz_de_usuario.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';
import { CreateMatrizUsuariosDto } from './dto/create-matriz_de_usuario.dto';
import { UpdateMatrizUsuariosDto } from './dto/update-matriz_de_usuario.dto';

@Injectable()
export class MatrizUsuariosService {
  constructor(
    @InjectRepository(MatrizUsuarios)
    private readonly repo: Repository<MatrizUsuarios>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  async create(
    dto: CreateMatrizUsuariosDto,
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
      Nombre_matriz: dto.Nombre_matriz,
      Descripcion: dto.Descripcion,
      Manual: files?.manual ? fs.readFileSync(files.manual[0].path) : null,
      ManualPath: files?.manual ? files.manual[0].path : null,
      sucursal,
      sucursal_id: dto.sucursal_id,
    });

    return this.repo.save(entity);
  }

  async findAll(sucursal_id?: number) {
    const where = sucursal_id ? { sucursal_id } : {};
    return this.repo.find({
      where,
      relations: ['sucursal'],
      order: { Id_matrizUsuarios: 'DESC' },
    });
  }

  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { Id_matrizUsuarios: id },
      relations: ['sucursal'],
    });
    if (!item) throw new NotFoundException('Matriz no encontrada');
    return item;
  }

  async update(id: number, dto: UpdateMatrizUsuariosDto) {
    const item = await this.findOne(id);

    if (dto.Nombre_matriz !== undefined) item.Nombre_matriz = dto.Nombre_matriz;
    if (dto.Descripcion !== undefined) item.Descripcion = dto.Descripcion;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      item.sucursal = sucursal;
      item.sucursal_id = sucursal.id;
    }

    return this.repo.save(item);
  }

  async updateManual(id: number, files: { manual?: Express.Multer.File[] }) {
    const item = await this.findOne(id);
    if (!files?.manual) throw new BadRequestException('Debe adjuntar archivo');

    if (item.ManualPath && fs.existsSync(item.ManualPath))
      fs.unlinkSync(item.ManualPath);

    item.ManualPath = files.manual[0].path;
    item.Manual = fs.readFileSync(item.ManualPath);

    return this.repo.save(item);
  }

  async remove(id: number) {
    const item = await this.findOne(id);
    if (item.ManualPath && fs.existsSync(item.ManualPath))
      fs.unlinkSync(item.ManualPath);
    await this.repo.remove(item);
    return { message: 'Matriz eliminada correctamente' };
  }

  async getManual(id: number): Promise<Buffer> {
    const item = await this.findOne(id);
    if (!item.Manual) throw new NotFoundException('Manual no encontrado');
    return item.Manual;
  }
}
