import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Empresa } from './entities/empresa.entity';

@Injectable()
export class EmpresasService {
  constructor(
    @InjectRepository(Empresa)
    private repo: Repository<Empresa>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  create(data: Partial<Empresa>) {
    const empresa = this.repo.create(data);
    return this.repo.save(empresa);
  }

  update(id: number, data: Partial<Empresa>) {
    return this.repo.update(id, data);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
