import {
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
  MaxLength,
} from 'class-validator';

export class UpdateFacturasSiteDto {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  NombreFS?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  Observaciones?: string;

  @IsOptional()
  @IsInt()
  Version?: number;

  @IsOptional()
  @IsDateString({}, { message: 'Fecha debe ser ISO (YYYY-MM-DD)' })
  Fecha?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
