// src/telecomunicaciones/diagramas-troncales/entities/diagramas_troncales.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('DiagramasDeTroncales')
export class DiagramasTroncales {
  @PrimaryGeneratedColumn({ name: 'Id_Tronc' })
  Id_Tronc: number;

  @Column({ name: 'NombreTroc', type: 'varchar', length: 150 })
  NombreTroc: string;

  @Column({ name: 'Tipo', type: 'varchar', length: 'MAX', nullable: true })
  Tipo?: string | null;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
  Version_actual: number;

  @Column({
    name: 'Fecha_actualizacion',
    type: 'datetime',
    default: () => 'GETDATE()',
  })
  Fecha_actualizacion: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int' })
  sucursal_id: number;

  @ManyToOne(() => Sucursal, { nullable: false })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
