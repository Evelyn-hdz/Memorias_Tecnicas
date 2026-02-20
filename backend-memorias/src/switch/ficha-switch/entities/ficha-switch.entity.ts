// src/telecomunicaciones/ficha_switch/entities/ficha_switch.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('FichaTecSwitch')
export class FichaSwitch {
  @PrimaryGeneratedColumn({ name: 'Id_FichaSw' })
  Id_FichaSw: number;

  @Column({ name: 'Nombre', type: 'varchar', length: 30 })
  Nombre: string;

  @Column({ name: 'Tipo', type: 'varchar', length: 30 })
  Tipo: string;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
  Version_actual: number;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  @Column({ name: 'Fecha_actualizacion', type: 'date', nullable: true })
  Fecha_actualizacion?: string | null;

  // FK real
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number | null;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal | null;
}
