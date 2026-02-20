// src/telecomunicaciones/plan_marcado/dto/update-plan_marcado.dto.ts
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdatePlanMarcadoDto {
  @IsString()
  @IsOptional()
  @MaxLength(150)
  Nombre_plan?: string;

  @IsString()
  @IsOptional()
  Descripcion?: string;

  // Si quisieras permitir setear la versión manualmente, puedes habilitarlo:
  // @IsInt()
  // @IsOptional()
  // Version_actual?: number;

  @IsInt()
  @IsOptional()
  sucursal_id?: number;
}
