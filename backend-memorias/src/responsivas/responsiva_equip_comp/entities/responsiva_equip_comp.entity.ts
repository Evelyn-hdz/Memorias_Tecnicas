import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Responsiva_Equipo_Computo')
export class ResponsivaEquipComp {
  @PrimaryGeneratedColumn({ name: 'Id_responsiva' })
  Id_responsiva: number;

  @Column({ name: 'Nombre_responsiva', type: 'varchar', length: 100 })
  Nombre: string;

  @Column({
    name: 'Descripcion',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  Observaciones?: string | null;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
  Version: number;

  @Column({
    name: 'Fecha_actualizacion',
    type: 'datetime',
    default: () => 'GETDATE()',
  })
  Fecha: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
