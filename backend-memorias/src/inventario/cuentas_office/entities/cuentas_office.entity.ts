// src/telecomunicaciones/cuentas_office/entities/cuentas_office.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('CuentasDeOffice')
export class CuentasOffice {
  @PrimaryGeneratedColumn({ name: 'Id_cuentaoff' })
  Id_cuentaoff: number;

  @Column({ name: 'Nombre', type: 'varchar', length: 30 })
  Nombre: string;

  @Column({ name: 'Departamento', type: 'varchar', length: 30 })
  Departamento: string;

  @Column({ name: 'Correo', type: 'varchar', length: 30 })
  Correo: string;

  @Column({ name: 'Contrasena', type: 'varchar', length: 30 })
  Contrasena: string;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
