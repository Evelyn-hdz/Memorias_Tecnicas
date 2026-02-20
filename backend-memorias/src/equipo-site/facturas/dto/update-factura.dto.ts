// src/telecomunicaciones/facturas_cableado_estruc/dto/update-facturas_cableado_estruc.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturasCableadoEstrucDto } from './create-factura.dto';
import { IsInt, IsOptional } from 'class-validator';

export class UpdateFacturasCableadoEstrucDto extends PartialType(
  CreateFacturasCableadoEstrucDto,
) {
  @IsOptional()
  @IsInt()
  Version_actual?: number;
}
