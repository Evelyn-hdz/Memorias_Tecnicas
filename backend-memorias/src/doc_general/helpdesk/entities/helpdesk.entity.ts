// src/telecomunicaciones/helpdesk/entities/helpdesk.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('helpdesk')
export class Helpdesk {
  @PrimaryGeneratedColumn({ name: 'Id_helpdesk' })
  Id_helpdesk: number;

  @Column({ name: 'Nombre_helpdesk', type: 'varchar', length: 100 })
  Nombre_helpdesk: string;

  @Column({
    name: 'Observaciones',
    type: 'varchar',
    length: 'MAX',
    nullable: true,
  })
  Observaciones?: string | null;

  @Column({ name: 'Version_actual', type: 'int' })
  Version_actual: number;

  @Column({ name: 'Fecha_actualizacion', type: 'datetime' })
  Fecha_actualizacion: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  @Column({ name: 'sucursal_id', type: 'int' })
  sucursal_id: number;

  @ManyToOne(() => Sucursal, { nullable: false })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
