// src/telecomunicaciones/ficha_cableado/dto/update-ficha_cableado.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateFichaCableadoDto } from './create-ficha-cableado.dto';

export class UpdateFichaCableadoDto extends PartialType(
  CreateFichaCableadoDto,
) {}
