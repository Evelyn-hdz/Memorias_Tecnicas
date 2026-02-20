// src/telecomunicaciones/impresoras/entities/impresora.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Impresoras')
export class Impresora {
  @PrimaryGeneratedColumn({ name: 'Id_Impre' })
  Id_Impre: number;

  @Column({ name: 'Modelo', type: 'varchar', length: 30 })
  Modelo: string;

  @Column({ name: 'Area', type: 'varchar', length: 30 })
  Area: string;

  // FK real
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
