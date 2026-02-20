import { IsOptional, IsString, MaxLength, IsInt } from 'class-validator';

export class CreatePatchPanelDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Nodo: string;

  @IsString()
  @MaxLength(30)
  Puerto: string;

  @IsString()
  @MaxLength(30)
  PuertoSwitch: string;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  Ubicacion?: string;

  @IsString()
  @MaxLength(30)
  Usuario: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
