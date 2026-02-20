// src/telecomunicaciones/memoria_instalacion/dto/create-memoria_instalacion.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateMemoriaInstalacionDto {
  @IsString()
  @MaxLength(60)
  @IsNotEmpty()
  Nombre_instalacion: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  Descripcion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  Comentarios?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
