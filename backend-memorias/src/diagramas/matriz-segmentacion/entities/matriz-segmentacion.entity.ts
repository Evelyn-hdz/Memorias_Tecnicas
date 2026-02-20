// src/telecomunicaciones/matriz_segmentacion/entities/matriz_segmentacion.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('MatrizSegmentacion')
export class MatrizSegmentacionEntity {
  @PrimaryGeneratedColumn({ name: 'Id_matrizSegmentacion' })
  id: number;

  @Column({ name: 'Nombre_matriz', type: 'varchar', length: 255 })
  nombre: string;

  @Column({
    name: 'Descripcion',
    type: 'varchar',
    length: 'MAX',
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

  @Column({ name: 'sucursal_id', type: 'int' })
  sucursal_id: number;

  @ManyToOne(() => Sucursal, { nullable: false })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
