import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreatePlanMlDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  Nombre_plan: string;

  @IsOptional()
  @IsString()
  Descripcion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
