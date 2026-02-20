import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Matriz')
export class Matriz {
  @PrimaryGeneratedColumn({ name: 'Id_matriz' }) // <-- Ajusta a 'Id_Mariz' si tu BD ya lo tiene así
  Id_matriz: number;

  @Column({ name: 'Nombre', type: 'varchar', length: 255 })
  Nombre: string;

  @Column({
    name: 'Descripcion',
    type: 'varchar',
    length: 'MAX',
    nullable: true,
  })
  Descripcion?: string | null;

  @Column({ name: 'Version_actual', type: 'int', default: 1 })
  Version_actual: number;

  @Column({
    name: 'Fecha_actualizacion',
    type: 'datetime',
    default: () => 'GETDATE()',
  })
  Fecha_actualizacion: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  // FK real
  @Column({ name: 'sucursal_id', type: 'int' })
  sucursal_id: number;

  @ManyToOne(() => Sucursal, { nullable: false })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
