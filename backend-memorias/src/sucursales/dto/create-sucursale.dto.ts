import { IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class CreateSucursalDto {
  @IsNotEmpty()
  nombre: string;

  @IsNotEmpty()
  direccion: string;

  @IsNumber()
  empresa_id: number;

  @IsOptional()
  activo?: boolean;
}
