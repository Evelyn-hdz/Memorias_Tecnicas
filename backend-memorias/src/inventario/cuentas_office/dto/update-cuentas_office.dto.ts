// src/telecomunicaciones/cuentas_office/dto/update-cuentas_office.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateCuentasOfficeDto } from './create-cuentas_office.dto';

export class UpdateCuentasOfficeDto extends PartialType(
  CreateCuentasOfficeDto,
) {}
