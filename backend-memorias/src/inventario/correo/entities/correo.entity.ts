import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Correos')
export class Correo {
  @PrimaryGeneratedColumn({ name: 'Id_Correo' })
  Id_Correo: number;

  @Column({ name: 'Correo', type: 'varchar', length: 30 })
  Correo: string;

  @Column({ name: 'Contrasena', type: 'varchar', length: 30 })
  Contrasena: string;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
