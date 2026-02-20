import { PartialType } from '@nestjs/mapped-types';
import { CreateHojasTecnicaDto } from './create-hojas_tecnica.dto';
import { IsInt, IsOptional } from 'class-validator';

export class UpdateHojasTecnicaDto extends PartialType(CreateHojasTecnicaDto) {
  @IsInt()
  @IsOptional()
  Version_actual?: number;
}
