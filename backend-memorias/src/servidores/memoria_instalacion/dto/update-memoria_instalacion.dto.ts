// src/telecomunicaciones/memoria_instalacion/dto/update-memoria_instalacion.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateMemoriaInstalacionDto } from './create-memoria_instalacion.dto';

export class UpdateMemoriaInstalacionDto extends PartialType(
  CreateMemoriaInstalacionDto,
) {}
