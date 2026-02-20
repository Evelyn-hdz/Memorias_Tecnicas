import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  Matches,
} from 'class-validator';

export class CreateTelefonosExtDto {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  @Matches(/^(?:\d{1,3}\.){3}\d{1,3}$/, { message: 'IP inválida' })
  IP?: string;

  @IsString()
  @MaxLength(30)
  No_Ext: string;

  @IsString()
  @MaxLength(30)
  Usuario: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Area?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Marca?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Modelo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Tipo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  NumeroSerie?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Activo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Comentarios?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
