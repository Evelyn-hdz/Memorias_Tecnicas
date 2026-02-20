import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateFichaTecDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Tipo: string;

  @IsOptional()
  @IsInt()
  Version_actual?: number; // Si no lo envías, DB lo pone en 1

  @IsOptional()
  @IsString()
  // Puedes mandar 'YYYY-MM-DD' desde el front; TypeORM lo guarda como DATE
  Fecha_actualizacion?: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
