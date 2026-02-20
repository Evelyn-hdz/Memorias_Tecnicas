import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateListadoNomDto {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  Nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Tipo?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;

  // Se puede omitir; la BD lo pone en 1 por defecto
  @IsOptional()
  @IsInt()
  Version_actual?: number;

  // Fecha_actualizacion la controla el backend; si la quieres manual:
  // @IsOptional()
  // @IsDateString()
  // Fecha_actualizacion?: string;
}
