// src/telecomunicaciones/cuentas_office/dto/create-cuentas_office.dto.ts
import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  IsEmail,
} from 'class-validator';

export class CreateCuentasOfficeDto {
  @IsString()
  @MaxLength(30)
  Nombre: string;

  @IsString()
  @MaxLength(30)
  Departamento: string;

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
