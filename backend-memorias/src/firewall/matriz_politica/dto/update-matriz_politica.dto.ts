// src/firewall/matriz_politica/dto/update-matriz_politica.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateMatrizPoliticaDto } from './create-matriz_politica.dto';
import {
  IsOptional,
  IsDateString,
  IsInt,
  IsString,
  MaxLength,
} from 'class-validator';

export class UpdateMatrizPoliticaDto extends PartialType(
  CreateMatrizPoliticaDto,
) {
  @IsOptional()
  @IsString()
  @MaxLength(150)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  descripcion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  version?: string;

  @IsOptional()
  @IsDateString()
  fecha?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
