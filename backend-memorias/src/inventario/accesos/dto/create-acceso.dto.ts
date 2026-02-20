import { IsOptional, IsString, MaxLength, IsInt } from 'class-validator';

export class CreateAccesosDto {
  @IsString()
  @MaxLength(30)
  Aplicacion: string;

  @IsString()
  @MaxLength(30)
  Direccion: string;

  @IsString()
  @MaxLength(30)
  Usuario: string;

  @IsString()
  @MaxLength(30)
  Contrasena: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Observaciones?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
