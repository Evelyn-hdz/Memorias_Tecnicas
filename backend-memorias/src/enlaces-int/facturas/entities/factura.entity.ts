// src/telecomunicaciones/facturas_enlaces/entities/factura_enlace.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('FacturasEnlacesDeInternet')
export class FacturaEnlace {
  @PrimaryGeneratedColumn({ name: 'Id_FactEI' })
  Id_FactEI: number;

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
  Fecha_actualizacion?: string | null; // yyyy-mm-dd

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
