import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('TelefonosExt')
export class TelefonosExt {
  @PrimaryGeneratedColumn({ name: 'Id_Ext' })
  Id_Ext: number;

  @Column({ name: 'IP', type: 'varchar', length: 30, nullable: true })
  IP?: string;

  @Column({ name: 'No_Ext', type: 'varchar', length: 30 })
  No_Ext: string;

  @Column({ name: 'Usuario', type: 'varchar', length: 30 })
  Usuario: string;

  @Column({ name: 'Area', type: 'varchar', length: 30, nullable: true })
  Area?: string;

  @Column({ name: 'Marca', type: 'varchar', length: 30, nullable: true })
  Marca?: string;

  @Column({ name: 'Modelo', type: 'varchar', length: 30, nullable: true })
  Modelo?: string;

  @Column({ name: 'Tipo', type: 'varchar', length: 30, nullable: true })
  Tipo?: string;

  @Column({ name: 'NumeroSerie', type: 'varchar', length: 30, nullable: true })
  NumeroSerie?: string;

  @Column({ name: 'Activo', type: 'varchar', length: 30, nullable: true })
  Activo?: string;

  @Column({ name: 'Comentarios', type: 'varchar', length: 30, nullable: true })
  Comentarios?: string;

  // FK REAL
  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
