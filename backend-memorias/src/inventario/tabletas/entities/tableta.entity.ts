import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Tabletas')
export class Tableta {
  @PrimaryGeneratedColumn({ name: 'Id_Tabletas' })
  Id_Tabletas: number;

  @Column({ name: 'Marca', type: 'varchar', length: 30, nullable: true })
  Marca?: string;

  @Column({ name: 'Modelo', type: 'varchar', length: 30, nullable: true })
  Modelo?: string;

  @Column({ name: 'Serie', type: 'varchar', length: 30, nullable: true })
  Serie?: string;

  @Column({ name: 'Color', type: 'varchar', length: 30, nullable: true })
  Color?: string;

  @Column({ name: 'HDD', type: 'varchar', length: 30, nullable: true })
  HDD?: string;

  @Column({ name: 'Memoria', type: 'varchar', length: 30, nullable: true })
  Memoria?: string;

  @Column({ name: 'Usuario', type: 'varchar', length: 30, nullable: true })
  Usuario?: string;

  @Column({ name: 'Cuenta', type: 'varchar', length: 30, nullable: true })
  Cuenta?: string;

  @Column({ name: 'Contrasena', type: 'varchar', length: 30, nullable: true })
  Contrasena?: string;

  @Column({ name: 'Factura', type: 'varchar', length: 30, nullable: true })
  Factura?: string;

  @Column({ name: 'Fecha', type: 'date', nullable: true })
  Fecha?: string;

  @Column({ name: 'Proveedor', type: 'varchar', length: 30, nullable: true })
  Proveedor?: string;

  @Column({ name: 'Cubo', type: 'varchar', length: 30, nullable: true })
  Cubo?: string;

  @Column({ name: 'CableCarga', type: 'varchar', length: 30, nullable: true })
  CableCarga?: string;

  @Column({ name: 'PlumaTactil', type: 'varchar', length: 30, nullable: true })
  PlumaTactil?: string;

  // FK real
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
