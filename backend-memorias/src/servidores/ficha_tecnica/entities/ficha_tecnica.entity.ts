// src/telecomunicaciones/ficha_tecnica/entities/ficha_tecnica.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Ficha_TecnicaCC')
export class FichaTecnica {
  @PrimaryGeneratedColumn({ name: 'Id_ficha' })
  Id_ficha: number;

  @Column({ name: 'Nombre_Ficha', type: 'varchar', length: 30 })
  Nombre_Ficha: string;

  @Column({ name: 'Tipo_ficha', type: 'varchar', length: 30 })
  Tipo_ficha: string;

  // Versionado del manual (auto en service)
  @Column({ name: 'Version_actual', type: 'int', nullable: true })
  Version_actual?: number | null;

  @Column({ name: 'Fecha_actualizacion', type: 'datetime', nullable: true })
  Fecha_actualizacion?: Date | null;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
