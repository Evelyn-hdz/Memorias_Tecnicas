// src/documentacion/politicasyproc_bd/dto/update-politicasyproc_bd.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreatePoliticasyprocBdDto } from './create-politicasyproc_bd.dto';

export class UpdatePoliticasyprocBdDto extends PartialType(
  CreatePoliticasyprocBdDto,
) {}
