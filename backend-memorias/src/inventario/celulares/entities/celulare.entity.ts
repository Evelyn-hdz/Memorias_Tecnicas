// src/telecomunicaciones/celulares/entities/celular.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Celulares')
export class Celular {
  @PrimaryGeneratedColumn({ name: 'Id_Celular' })
  Id_Celular: number;

  @Column({ name: 'Marca', type: 'varchar', length: 30 })
  Marca: string;

  @Column({ name: 'Modelo', type: 'varchar', length: 30 })
  Modelo: string;

  @Column({ name: 'Serie', type: 'varchar', length: 30, nullable: true })
  Serie?: string;

  @Column({ name: 'Color', type: 'varchar', length: 30, nullable: true })
  Color?: string;

  @Column({ name: 'HDD', type: 'varchar', length: 30, nullable: true })
  HDD?: string;

  @Column({ name: 'Memoria', type: 'varchar', length: 30, nullable: true })
  Memoria?: string;

  @Column({ name: 'Usuario', type: 'varchar', length: 30 })
  Usuario: string;

  @Column({ name: 'Cuenta', type: 'varchar', length: 30, nullable: true })
  Cuenta?: string;

  @Column({ name: 'Contrasena', type: 'varchar', length: 30 })
  Contrasena: string;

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

  // === Archivos (opcional, como en AccessPoint) ===
  @Column({ name: 'Imagen', type: 'varbinary', length: 'MAX', nullable: true })
  Imagen?: Buffer | null;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null; // aquí puedes subir el PDF de la factura

  @Column({ name: 'ImagenPath', type: 'varchar', length: 255, nullable: true })
  ImagenPath?: string | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  // FK
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
