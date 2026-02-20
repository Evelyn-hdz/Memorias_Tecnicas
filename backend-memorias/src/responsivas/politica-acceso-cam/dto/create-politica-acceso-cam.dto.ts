import {
  IsInt,
  IsOptional,
  IsString,
  IsNotEmpty,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class CreatePoliticaAccesoCamDto {
  @IsString()
  @MaxLength(100)
  @IsNotEmpty()
  Nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(4000)
  Observaciones?: string;

  // Recomiendo string para versiones semánticas (e.g. "1.0.3")
  @IsString()
  @MaxLength(20)
  @IsNotEmpty()
  Version: string;

  // ISO 8601: "2026-02-17" o "2026-02-17T13:00:00Z"
  @IsDateString()
  @IsNotEmpty()
  Fecha: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
