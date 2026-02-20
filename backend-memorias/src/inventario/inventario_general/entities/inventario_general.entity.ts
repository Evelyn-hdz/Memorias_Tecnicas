// src/inventario_general/entities/inventario_general.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Inventario_general')
export class InventarioGeneral {
  @PrimaryGeneratedColumn({ name: 'Id_Inv' })
  Id_Inv: number;

  @Column({ name: 'IP', type: 'varchar', length: 15, nullable: true })
  IP?: string;

  @Column({ name: 'Nomenglatura', type: 'varchar', length: 60 })
  Nomenglatura: string;

  @Column({ name: 'UsuarioEmple', type: 'varchar', length: 60, nullable: true })
  UsuarioEmple?: string;

  @Column({ name: 'Departamento', type: 'varchar', length: 60, nullable: true })
  Departamento?: string;

  @Column({ name: 'UsuarioSO', type: 'varchar', length: 60, nullable: true })
  UsuarioSO?: string;

  @Column({ name: 'Contrasena', type: 'varchar', length: 60, nullable: true })
  Contrasena?: string;

  @Column({ name: 'Marca', type: 'varchar', length: 40, nullable: true })
  Marca?: string;

  @Column({ name: 'Modelo', type: 'varchar', length: 40, nullable: true })
  Modelo?: string;

  @Column({ name: 'Tipo', type: 'varchar', length: 30, nullable: true })
  Tipo?: string;

  @Column({ name: 'NS', type: 'varchar', length: 60, nullable: true })
  NS?: string;

  @Column({ name: 'Procesador', type: 'varchar', length: 40, nullable: true })
  Procesador?: string;

  @Column({ name: 'Memoria', type: 'varchar', length: 30, nullable: true })
  Memoria?: string;

  @Column({ name: 'HDD', type: 'varchar', length: 30, nullable: true })
  HDD?: string;

  @Column({ name: 'InicioGarantia', type: 'date', nullable: true })
  InicioGarantia?: string;

  @Column({ name: 'Antiguedad', type: 'float', nullable: true })
  Antiguedad?: number;

  @Column({ name: 'Factura', type: 'varchar', length: 50, nullable: true })
  Factura?: string;

  @Column({ name: 'Proveedor', type: 'varchar', length: 60, nullable: true })
  Proveedor?: string;

  @Column({ name: 'Office', type: 'varchar', length: 30, nullable: true })
  Office?: string;

  @Column({ name: 'Antivirus', type: 'varchar', length: 30, nullable: true })
  Antivirus?: string;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
