import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('memoria_conf')
export class MemoriaConf {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column({ name: 'nombre', type: 'varchar', length: 50 })
  nombre: string;

  @Column({ name: 'descripcion', type: 'varchar', length: 255, nullable: true })
  descripcion?: string;

  @Column({ name: 'version', type: 'varchar', length: 20 })
  version: string;

  @Column({ name: 'fecha', type: 'datetime', default: () => 'GETDATE()' })
  fecha: Date;

  @Column({ name: 'manual', type: 'varbinary', length: 'MAX', nullable: true })
  manual?: Buffer | null;

  @Column({ name: 'manual_path', type: 'varchar', length: 255, nullable: true })
  manual_path?: string | null;

  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
