// src/telecomunicaciones/pruebas_pentascaner/dto/create-pruebas_pentascaner.dto.ts
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePruebasPentascanerDto {
  @IsString()
  @IsNotEmpty()
  Nombre_prueba: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
