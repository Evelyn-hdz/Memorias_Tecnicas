// src/politicas/politica_cancelacion/dto/create-politica_cancelacion.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  IsNotEmpty,
  MaxLength,
  IsDateString,
  Min,
} from 'class-validator';

export class CreatePoliticaCancelacionDto {
  @IsString()
  @MaxLength(200)
  @IsNotEmpty()
  Nombre: string;

  @IsOptional()
  @IsString()
  Observaciones?: string;

  @IsInt()
  @Min(1)
  Version: number;

  @IsDateString(
    {},
    { message: 'Fecha inválida. Use formato ISO (YYYY-MM-DD).' },
  )
  Fecha: string; // se mapeará a Date en la entidad

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
