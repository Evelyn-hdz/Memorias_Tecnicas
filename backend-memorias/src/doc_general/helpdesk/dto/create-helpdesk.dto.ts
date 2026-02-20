// src/telecomunicaciones/helpdesk/dto/create-helpdesk.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class CreateHelpdeskDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  Nombre_helpdesk: string;

  @IsOptional()
  @IsString()
  // Observaciones largas -> sin MaxLength, o podrías usar @MaxLength(4000) si quieres acotar
  Observaciones?: string;

  @IsInt()
  @IsNotEmpty()
  Version_actual: number;

  @IsDateString()
  @IsNotEmpty()
  Fecha_actualizacion: string; // se recibirá ISO string y se convertirá a Date en el service

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
