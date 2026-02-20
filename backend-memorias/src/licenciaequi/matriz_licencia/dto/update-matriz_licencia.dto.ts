// src/telecomunicaciones/matriz_licencia/dto/update-matriz_licencia.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateMatrizLicenciaDto } from './create-matriz_licencia.dto';

export class UpdateMatrizLicenciaDto extends PartialType(
  CreateMatrizLicenciaDto,
) {}
