import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePlanDeSustDto {
  @IsString()
  @IsNotEmpty()
  Nombre: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
