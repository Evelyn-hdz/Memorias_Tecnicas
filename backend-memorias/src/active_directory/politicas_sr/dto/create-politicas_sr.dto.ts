// src/seguridad/politicas_sr/dto/create-politicas_sr.dto.ts
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreatePoliticasSrDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  // archivo 'manual' llega por multipart; no se valida aquí
  // Manual/ManualPath los carga el servicio

  @IsOptional()
  Fecha_actualizacion?: string; // formato 'YYYY-MM-DD' (se convertirá a Date)

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
