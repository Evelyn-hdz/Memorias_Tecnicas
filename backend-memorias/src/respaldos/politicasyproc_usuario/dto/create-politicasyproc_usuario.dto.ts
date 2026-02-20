// src/documentos/politicasyproc_usuario/dto/create-politicasyproc_usuario.dto.ts
import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsDateString,
  Min,
} from 'class-validator';

export class CreatePoliticasyprocUsuarioDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  Version_actual?: number; // Tiene DEFAULT 1 en BD

  @IsOptional()
  @IsDateString(
    {},
    { message: 'Fecha_actualizacion debe ser ISO 8601 (YYYY-MM-DD)' },
  )
  Fecha_actualizacion?: string; // Se guardará como DATE

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
