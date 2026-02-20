import {
  IsOptional,
  IsString,
  MaxLength,
  IsInt,
  IsEmail,
} from 'class-validator';

export class CreateCorreoDto {
  @IsEmail({}, { message: 'Correo inválido' })
  @MaxLength(30)
  Correo: string;

  @IsString()
  @MaxLength(30)
  Contrasena: string;

  @IsOptional()
  @IsInt()
  sucursal_id?: number;
}
