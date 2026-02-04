import { Module } from '@nestjs/common';
import { CasosService } from './casos.service';
import { CasosController } from './casos.controller';
import { PrismaService } from '../prisma.service'; // Asegúrate que la ruta sea correcta

@Module({
  controllers: [CasosController],
  providers: [CasosService, PrismaService],
})
export class CasosModule {}