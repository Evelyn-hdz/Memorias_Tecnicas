// src/telecomunicaciones/ficha_tecnica/dto/create-ficha_tecnica.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateFichaTecnicaDto {
  @IsString()
  @MaxLength(30)
  @IsNotEmpty()
  Nombre_Ficha: string;

  @IsString()
  @MaxLength(30)
  @IsNotEmpty()
  Tipo_ficha: string;

  // Igual que en AccessPoint: la sucursal puede ser opcional al crear
  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
