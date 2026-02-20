import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateFichaTecDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  descripcion?: string;

  @IsInt()
  version: number;

  @IsOptional()
  fecha?: Date;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
