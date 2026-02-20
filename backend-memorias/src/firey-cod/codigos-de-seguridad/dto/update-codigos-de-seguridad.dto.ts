// src/telecomunicaciones/codigos-de-seguridad/dto/update-codigos-de-seguridad.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateCodigosDeSeguridadDto } from './create-codigos-de-seguridad.dto';

export class UpdateCodigosDeSeguridadDto extends PartialType(
  CreateCodigosDeSeguridadDto,
) {}
