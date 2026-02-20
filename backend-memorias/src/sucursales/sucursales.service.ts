import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sucursal } from './entities/sucursale.entity';
import { CreateSucursalDto } from './dto/create-sucursale.dto';
import { UpdateSucursalDto } from './dto/update-sucursale.dto';

@Injectable()
export class SucursalesService {
  constructor(
    @InjectRepository(Sucursal)
    private repo: Repository<Sucursal>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  findByEmpresa(id: number) {
    return this.repo.find({ where: { empresa_id: id } });
  }

  create(dto: CreateSucursalDto) {
    const sucursal = this.repo.create(dto);
    return this.repo.save(sucursal);
  }

  update(id: number, dto: UpdateSucursalDto) {
    return this.repo.update(id, dto);
  }

  delete(id: number) {
    return this.repo.delete(id);
  }
}
