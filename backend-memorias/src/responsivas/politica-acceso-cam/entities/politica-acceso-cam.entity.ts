import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('PoliticaAccesoCam')
export class PoliticaAccesoCam {
  @PrimaryGeneratedColumn({ name: 'Id_politicaCAM' })
  Id_politicaCAM: number;

  @Column({ name: 'Nombre_politica', type: 'varchar', length: 100 })
  Nombre: string;

  // Si usas SQL Server, 'varchar' + length:'MAX' es consistente con tu código.
  // Si usas MySQL, considera cambiar a { type: 'longtext' }.
  @Column({
    name: 'Descripcion',
    type: 'varchar',
    length: 'MAX',
    nullable: true,
  })
  Observaciones?: string | null;

  @Column({ name: 'Version_actual', type: 'varchar', length: 20 })
  Version: string;

  @Column({ name: 'Fecha_actualizacion', type: 'datetime' })
  Fecha: Date;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  // FK REAL (opcional, igual que AccessPoint)
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
