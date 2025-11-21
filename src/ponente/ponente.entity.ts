import { EventoEntity } from 'src/evento/evento.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class PonenteEntity {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column()
  nombre: string;

  @Column()
  cedula: number;

  @Column()
  email: string;

  @Column()
  tipoPonente: string;

  @Column()
  especialidad: string;

  @OneToMany(() => EventoEntity, (evento) => evento.ponente)
  eventos: EventoEntity[];
}
