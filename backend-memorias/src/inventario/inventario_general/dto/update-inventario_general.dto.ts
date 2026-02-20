// src/inventario_general/dto/update-inventario_general.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateInventarioGeneralDto } from './create-inventario_general.dto';

export class UpdateInventarioGeneralDto extends PartialType(
  CreateInventarioGeneralDto,
) {}
