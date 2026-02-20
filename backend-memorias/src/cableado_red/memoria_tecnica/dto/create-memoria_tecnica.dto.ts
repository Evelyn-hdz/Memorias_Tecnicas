import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMemoriaTecnicaDto {
  @IsString()
  @IsNotEmpty()
  Nombre_memoria: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
