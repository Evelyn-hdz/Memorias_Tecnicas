// src/control_de_cambios/entities/control_de_cambio.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Control_de_cambios')
export class ControlDeCambioEntity {
  @PrimaryGeneratedColumn({ name: 'Id_cdc' })
  id: number; // mantenemos "id" para no romper tu front actual

  @Column({ name: 'Nombre_cdc', type: 'varchar', length: 30 })
  nombre: string;

  @Column({ name: 'Tipo_cdc', type: 'varchar', length: 30 })
  tipo: string;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
  versionActual: number;

  @Column({
    name: 'Fecha_actualizacion',
    type: 'datetime',
    default: () => 'GETDATE()', // MSSQL; para MySQL usa NOW()
  })
  fechaActualizacion: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  manualPath?: string | null;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
