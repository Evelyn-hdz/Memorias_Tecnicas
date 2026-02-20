// src/telecomunicaciones/ficha_switch/dto/create-ficha_switch.dto.ts
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateFichaSwitchDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;

  // Opcionales por si quieres setearlos manualmente; normalmente los controlo en el service:
  @IsOptional()
  @IsInt()
  Version_actual?: number;

  @IsOptional()
  @IsString()
  Fecha_actualizacion?: string; // ISO (yyyy-mm-dd) si quisieras forzarlo, pero mejor lo pone el backend
}
