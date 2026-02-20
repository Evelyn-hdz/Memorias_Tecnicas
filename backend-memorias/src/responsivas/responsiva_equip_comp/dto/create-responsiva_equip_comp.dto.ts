import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsDateString,
} from 'class-validator';

export class CreateResponsivaEquipCompDto {
  @IsString()
  @MaxLength(100)
  Nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  Observaciones?: string;

  @IsOptional()
  @IsInt()
  Version?: number; // default en servicio = 1

  @IsOptional()
  @IsDateString()
  Fecha?: string; // ISO date string. default en servicio = new Date()

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
