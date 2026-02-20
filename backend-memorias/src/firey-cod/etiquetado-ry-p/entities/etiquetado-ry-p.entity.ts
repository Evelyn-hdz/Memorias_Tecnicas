// src/telecomunicaciones/etiquetado-r-yp/entities/etiquetado_ryp.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Etiquetado_RyP')
export class EtiquetadoRyP {
  @PrimaryGeneratedColumn({ name: 'Id_etiquetado' })
  id: number;

  @Column({ name: 'Nombre_etiquetado', type: 'varchar', length: 100 })
  nombre: string;

  @Column({
    name: 'Descripcion',
    type: 'varchar',
    length: 'max',
    nullable: true,
  })
  descripcion: string | null;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
  versionActual: number;

  @Column({ name: 'Fecha_actualizacion', type: 'datetime' })
  fechaActualizacion: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  manualPath?: string | null;

  @Column({ name: 'sucursal_id', type: 'int', nullable: false })
  sucursal_id: number;

  @ManyToOne(() => Sucursal, { nullable: false })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
