// src/telecomunicaciones/facturas_switch/dto/update-facturas_switch.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturasSwitchDto } from './create-factura.dto';

export class UpdateFacturasSwitchDto extends PartialType(
  CreateFacturasSwitchDto,
) {}
