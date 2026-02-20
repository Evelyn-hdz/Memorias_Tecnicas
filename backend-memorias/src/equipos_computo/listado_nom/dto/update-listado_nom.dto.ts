import { PartialType } from '@nestjs/mapped-types';
import { CreateListadoNomDto } from './create-listado_nom.dto';
import { IsInt, IsOptional } from 'class-validator';

export class UpdateListadoNomDto extends PartialType(CreateListadoNomDto) {
  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
