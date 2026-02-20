// src/telecomunicaciones/ficha_tecnica/dto/update-ficha_tecnica.dto.ts
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateFichaTecnicaDto {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  Nombre_Ficha?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Tipo_ficha?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
