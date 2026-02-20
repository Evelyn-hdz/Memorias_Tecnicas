// src/telecomunicaciones/facturas_cableado_estruc/entities/facturas_cableado_estruc.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('FacturasCableadoEstruc')
export class FacturasCableadoEstruc {
  @PrimaryGeneratedColumn({ name: 'Id_FactCE' })
  Id_FactCE: number;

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
  Fecha_actualizacion?: string | null; // 'YYYY-MM-DD'

  // FK real
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
