import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { TransaccionesController } from './transacciones.controller';
import { TransaccionesService } from './transacciones.service';

@Module({
  imports: [PrismaModule],
  controllers: [TransaccionesController],
  providers: [TransaccionesService],
})
export class TransaccionesModule {}
