import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgendamentosModule } from './agendamentos/agendamentos.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mssql',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 1433,
      username: process.env.DB_USERNAME || 'sa',
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE || 'CutAndGoDB',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false, // No mundo real/produção, use false. Nós criamos as tabelas no SQL bruto.
      options: {
        encrypt: false, // Mude para true se estiver usando Azure SQL
        trustServerCertificate: true, // Importante para desenvolvimento local
      },
    }),
    AgendamentosModule,
  ],
})
export class AppModule {}