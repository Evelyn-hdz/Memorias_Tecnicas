// src/telecomunicaciones/codigos-de-seguridad/entities/codigos-de-seguridad.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('CodigosDeSeguridad')
export class CodigosDeSeguridadEntity {
  @PrimaryGeneratedColumn({ name: 'Id_codigosdS' })
  Id_codigosdS: number;

  @Column({ name: 'Equipo', type: 'varchar', length: 30 })
  Equipo: string;

  @Column({ name: 'Marca', type: 'varchar', length: 30 })
  Marca: string;

  @Column({ name: 'Modelo', type: 'varchar', length: 30 })
  Modelo: string;

  @Column({ name: 'Serie', type: 'varchar', length: 30 })
  Serie: string;

  @Column({ name: 'Ip', type: 'varchar', length: 30 })
  Ip: string;

  @Column({ name: 'EXT', type: 'int' })
  EXT: number;

  @Column({ name: 'DID', type: 'varchar', length: 30 })
  DID: string;

  @Column({ name: 'Usuario', type: 'varchar', length: 30 })
  Usuario: string;

  // FK numérica (útil para filtros directos y updates)
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number | null;

  @ManyToOne(() => Sucursal, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal | null;
}
