// src/politicas/politica_cancelacion/entities/politica_cancelacion.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('PoliticaDeCancelacion')
export class PoliticaCancelacion {
  @PrimaryGeneratedColumn({ name: 'id' })
  Id_politica: number;

  @Column({ name: 'Nombre_politica', type: 'varchar', length: 200 })
  Nombre: string;

  @Column({
    name: 'Descripcion',
    type: 'varchar',
    length: 'MAX',
    nullable: true,
  })
  Observaciones?: string | null;

  @Column({ name: 'Version_actual', type: 'int' })
  Version: number;

  @Column({ name: 'Fecha_actualizacion', type: 'datetime' })
  Fecha: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  // FK real como en AccessPoint
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
