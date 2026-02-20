// src/matriz_de_usuarios/entities/matriz_de_usuario.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Sucursal } from '../../../sucursales/entities/sucursale.entity';

@Entity('Matriz_Usuarios')
export class MatrizUsuarios {
  @PrimaryGeneratedColumn({ name: 'Id_matrizUsuarios' })
  Id_matrizUsuarios: number;

  @Column({ name: 'Nombre_matriz', type: 'varchar', length: 100 })
  Nombre_matriz: string;

  @Column({ name: 'Descripcion', type: 'varchar', length: 255, nullable: true })
  Descripcion?: string;

  @Column({ name: 'Manual', type: 'varbinary', length: 'MAX', nullable: true })
  Manual?: Buffer | null;

  @Column({ name: 'ManualPath', type: 'varchar', length: 255, nullable: true })
  ManualPath?: string | null;

  @Column({ name: 'sucursal_id', type: 'int', nullable: true })
  sucursal_id?: number;

  @ManyToOne(() => Sucursal, { nullable: true })
  @JoinColumn({ name: 'sucursal_id' })
  sucursal?: Sucursal;
}
