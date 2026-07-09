import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // 1. Importe o módulo do TypeORM
import { AgendamentosService } from './agendamentos.service';
import { AgendamentosController } from './agendamentos.controller';
import { Agendamento } from './agendamento.entity'; // 2. Importe a sua entidade

@Module({
  imports: [
    TypeOrmModule.forFeature([Agendamento])
  ],
  controllers: [AgendamentosController],
  providers: [AgendamentosService],
})
export class AgendamentosModule {}