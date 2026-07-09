import { Controller } from '@nestjs/common';
import { AgendamentosService } from './agendamentos.service';

@Controller('agendamentos')
export class AgendamentosController {
  constructor(private readonly agendamentosService: AgendamentosService) {}
}
