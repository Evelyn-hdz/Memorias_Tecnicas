import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Accesos')
export class Accesos {
  @PrimaryGeneratedColumn({ name: 'Id_Accesos' })
  Id_Accesos: number;

  @Column({ name: 'Aplicacion', type: 'varchar', length: 30 })
  Aplicacion: string;

  @Column({ name: 'Direccion', type: 'varchar', length: 30 })
  Direccion: string;

  @Column({ name: 'Usuario', type: 'varchar', length: 30 })
  Usuario: string;

  @Column({ name: 'Contrasena', type: 'varchar', length: 30 })
  Contrasena: string;

  @Column({
    name: 'Observaciones',
    type: 'varchar',
    length: 30,
    nullable: true,
  })
  Observaciones?: string;

  // FK real
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
