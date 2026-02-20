// src/matriz_de_usuarios/dto/create-matriz_de_usuario.dto.ts
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMatrizUsuariosDto {
  @IsString()
  @IsNotEmpty()
  Nombre_matriz: string;

  @IsOptional()
  @IsString()
  Descripcion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
