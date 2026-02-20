import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateMemoriaConfDto {
  @IsString()
  @MaxLength(50)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  descripcion?: string;

  @IsString()
  @MaxLength(20)
  version: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
