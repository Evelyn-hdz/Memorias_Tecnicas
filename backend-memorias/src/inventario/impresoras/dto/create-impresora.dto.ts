// src/telecomunicaciones/impresoras/dto/create-impresora.dto.ts
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateImpresoraDto {
  @IsString()
  @MaxLength(30)
  Modelo: string;

  @IsString()
  @MaxLength(30)
  Area: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
