import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Memoria_Confy_Equi')
export class MemoriaConfyEqui {
  @PrimaryGeneratedColumn({ name: 'Id_memoriaCE' })
  id: number;

  @Column({ name: 'Nombre_memoria', type: 'varchar', length: 255 })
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

  // FK REAL (explícita + relación, igual que en AccessPoint)
  @Column({ name: 'sucursal_id', type: 'int', nullable: false })
  sucursal_id: number;

  @ManyToOne(() => Sucursal, { nullable: false })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal: Sucursal;
}
