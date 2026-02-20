// src/telecomunicaciones/facturas_enlaces/dto/update-factura_enlace.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturaEnlaceDto } from './create-factura.dto';

export class UpdateFacturaEnlaceDto extends PartialType(
  CreateFacturaEnlaceDto,
) {}
