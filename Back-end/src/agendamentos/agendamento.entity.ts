import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({name:"Agendamentos"})
export class Agendamento {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'BarbeiroId' })
  barbeiroId!: number;

  @Column({ name: 'NomeCliente' })
  nomeCliente!: string;

  @Column({ name: 'DataHora' })
  dataHora!: Date;

  @Column({ default: 'Ativo' })
  status!: string;
}
