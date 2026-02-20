import { IsInt, IsOptional, IsString } from 'class-validator';

export class UpdateMemoriaTecnicaDto {
  @IsString()
  @IsOptional()
  Nombre_memoria?: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsOptional()
  sucursal_id?: number;
}
