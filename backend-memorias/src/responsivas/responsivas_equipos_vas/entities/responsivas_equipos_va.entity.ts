import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Responsivas_Equipos_VAS')
export class ResponsivasEquiposVas {
  @PrimaryGeneratedColumn({ name: 'Id_responsiva' })
  Id_responsiva: number;

  @Column({ name: 'Nombre_responsiva', type: 'varchar', length: 255 })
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

  @Column({ name: 'Fecha_actualizacion', type: 'datetime2' })
  Fecha: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  // FK opcional (igual que en AccessPoint)
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
