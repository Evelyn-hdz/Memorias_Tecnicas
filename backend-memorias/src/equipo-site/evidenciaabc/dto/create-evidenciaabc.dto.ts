// src/documentacion/evidenciaabc/dto/create-evidenciaabc.dto.ts
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateEvidenciaABCDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // default=1 a nivel DB; si lo mandas, se respeta

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
