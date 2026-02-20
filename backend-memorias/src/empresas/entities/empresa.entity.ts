import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('empresas')
export class Empresa {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  rfc: string;

  @Column()
  direccion: string;

  @Column()
  telefono: string;

  @Column()
  email: string;
}
