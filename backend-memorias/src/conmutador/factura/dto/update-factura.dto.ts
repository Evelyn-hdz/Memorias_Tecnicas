// src/telecomunicaciones/facturas_conmutador/dto/update-factura_conmutador.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturaConmutadorDto } from './create-factura.dto';

export class UpdateFacturaConmutadorDto extends PartialType(
  CreateFacturaConmutadorDto,
) {}
