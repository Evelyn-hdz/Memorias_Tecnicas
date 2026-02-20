// src/telecomunicaciones/responsivas_servidores/dto/create-responsivas_servidores.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class CreateResponsivasServidoresDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  Nombre_responsiva: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  Version_actual: number;

  // Si no la mandas, en el service uso new Date() por defecto
  @IsOptional()
  @IsDateString()
  Fecha_actualizacion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
