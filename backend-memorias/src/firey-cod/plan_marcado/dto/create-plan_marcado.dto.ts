// src/telecomunicaciones/plan_marcado/dto/create-plan_marcado.dto.ts
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreatePlanMarcadoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  Nombre_plan: string;

  @IsString()
  @IsOptional()
  // Para SQL Server usamos varchar(max), no aplica MaxLength acá,
  // pero lo dejamos sin límite en DB.
  Descripcion?: string;

  @IsInt()
  @IsNotEmpty()
  sucursal_id: number;
}
