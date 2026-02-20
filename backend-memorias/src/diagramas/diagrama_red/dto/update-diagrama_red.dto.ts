import { PartialType } from '@nestjs/mapped-types';
import { CreateDiagramaRedDto } from './create-diagrama_red.dto';
import { IsOptional, IsString, IsInt } from 'class-validator';

export class UpdateDiagramaRedDto extends PartialType(CreateDiagramaRedDto) {
  @IsOptional()
  @IsString()
  Nombre_diagrama?: string;

  @IsOptional()
  @IsString()
  Descripcion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
