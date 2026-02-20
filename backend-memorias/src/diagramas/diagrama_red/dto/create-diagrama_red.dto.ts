import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateDiagramaRedDto {
  @IsString()
  @IsNotEmpty()
  Nombre_diagrama: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
