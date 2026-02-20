// src/telecomunicaciones/responsivas_equipos_site/dto/update-responsivas_equipos_site.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class UpdateResponsivasEquiposSiteDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  Nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(4000)
  Observaciones?: string;

  @IsOptional()
  @IsInt()
  Version?: number;

  @IsOptional()
  @IsDateString()
  Fecha?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
