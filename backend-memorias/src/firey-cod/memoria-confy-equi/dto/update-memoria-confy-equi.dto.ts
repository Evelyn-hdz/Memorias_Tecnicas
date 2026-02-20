import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateMemoriaConfyEquiDto {
  @IsString()
  @IsOptional()
  @MaxLength(255)
  Nombre_memoria?: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsOptional()
  sucursal_id?: number;
}
