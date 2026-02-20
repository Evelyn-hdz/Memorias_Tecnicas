import {
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateResponsivasEquiposVasDto {
  @IsString()
  @MaxLength(255)
  Nombre: string;

  @IsOptional()
  @IsString()
  Observaciones?: string;

  @IsInt()
  Version: number;

  @IsDateString({}, { message: 'Fecha debe estar en formato ISO (YYYY-MM-DD)' })
  Fecha: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
