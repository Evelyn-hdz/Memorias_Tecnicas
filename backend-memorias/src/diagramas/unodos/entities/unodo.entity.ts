// src/telecomunicaciones/unodos/entities/unodos.entity.ts
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Unodos')
export class Unodos {
  @PrimaryGeneratedColumn({ name: 'Id_unodos' })
  Id_unodos: number;

  @Column({ name: 'Nombre_unodos', type: 'varchar', length: 255 })
  Nombre_unodos: string;

  @Column({
    name: 'Descripcion',
    type: 'varchar',
    length: 'MAX',
    nullable: true,
  })
  Descripcion?: string | null;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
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
