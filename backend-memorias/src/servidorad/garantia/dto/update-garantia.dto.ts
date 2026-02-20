// src/telecomunicaciones/garantia_servidor_ad/dto/update-garantia_servidor_ad.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateGarantiaServidorAdDto } from './create-garantia.dto';

export class UpdateGarantiaServidorAdDto extends PartialType(
  CreateGarantiaServidorAdDto,
) {}
