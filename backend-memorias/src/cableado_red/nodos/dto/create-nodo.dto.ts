import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateNodosDto {
  @IsString()
  @IsNotEmpty()
  Nombre_nodos: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
