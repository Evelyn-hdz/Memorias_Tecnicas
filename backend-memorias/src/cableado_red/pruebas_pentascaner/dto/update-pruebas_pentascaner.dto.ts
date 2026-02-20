// src/telecomunicaciones/pruebas_pentascaner/dto/update-pruebas_pentascaner.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreatePruebasPentascanerDto } from './create-pruebas_pentascaner.dto';

export class UpdatePruebasPentascanerDto extends PartialType(
  CreatePruebasPentascanerDto,
) {}
