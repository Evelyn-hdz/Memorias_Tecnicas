import { PartialType } from '@nestjs/mapped-types';
import { IsInt, IsOptional, IsDateString } from 'class-validator';
import { CreateMatrizDto } from './create-matriz.dto';

export class UpdateMatrizDto extends PartialType(CreateMatrizDto) {
  @IsOptional()
  @IsInt()
  Version_actual?: number;

  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string; // se convertirá a Date en el service si viene
}
