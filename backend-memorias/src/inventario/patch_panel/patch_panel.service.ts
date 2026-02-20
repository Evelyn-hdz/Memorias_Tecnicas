import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreatePatchPanelDto } from './dto/create-patch_panel.dto';
import { UpdatePatchPanelDto } from './dto/update-patch_panel.dto';
import { PatchPanel } from './entities/patch_panel.entity';
import { Sucursal } from '../../sucursales/entities/sucursale.entity';

@Injectable()
export class PatchPanelService {
  constructor(
    @InjectRepository(PatchPanel)
    private readonly repo: Repository<PatchPanel>,

    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  /* -------- CREATE -------- */
  async create(dto: CreatePatchPanelDto) {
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
      Nodo: dto.Nodo,
      Puerto: dto.Puerto,
      PuertoSwitch: dto.PuertoSwitch,
      Ubicacion: dto.Ubicacion,
      Usuario: dto.Usuario,
      sucursal: sucursal,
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
      order: { Id_PP: 'DESC' },
    });
  }

  /* -------- READ ONE -------- */
  async findOne(Id_PP: number) {
    const pp = await this.repo.findOne({
      where: { Id_PP },
      relations: ['sucursal'],
    });

    if (!pp) throw new NotFoundException(`PatchPanel ${Id_PP} no existe`);
    return pp;
  }

  /* -------- UPDATE -------- */
  async update(id: number, dto: UpdatePatchPanelDto) {
    const pp = await this.findOne(id);

    if (dto.Nombre !== undefined) pp.Nombre = dto.Nombre;
    if (dto.Nodo !== undefined) pp.Nodo = dto.Nodo;
    if (dto.Puerto !== undefined) pp.Puerto = dto.Puerto;
    if (dto.PuertoSwitch !== undefined) pp.PuertoSwitch = dto.PuertoSwitch;
    if (dto.Ubicacion !== undefined) pp.Ubicacion = dto.Ubicacion;
    if (dto.Usuario !== undefined) pp.Usuario = dto.Usuario;

    if (dto.sucursal_id !== undefined) {
      const sucursal = await this.sucursalRepo.findOne({
        where: { id: dto.sucursal_id },
      });
      if (!sucursal) throw new NotFoundException('Sucursal no encontrada');
      pp.sucursal = sucursal;
      pp.sucursal_id = sucursal.id;
    }

    return this.repo.save(pp);
  }

  /* -------- DELETE -------- */
  async remove(id: number) {
    const pp = await this.findOne(id);
    await this.repo.remove(pp);
    return { message: 'Patch Panel eliminado correctamente' };
  }
}
