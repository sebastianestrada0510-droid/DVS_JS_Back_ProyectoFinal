import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransaccionDto } from './dto/create-transaccione.dto';
import { UpdateTransaccionDto } from './dto/update-transaccione.dto';

@Injectable()
export class TransaccionesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateTransaccionDto) {
    return this.prisma.transaccion.create({ data: dto });
  }

  findAll() {
    return this.prisma.transaccion.findMany({ include: { categoria: true } });
  }

  async findOne(id: number) {
    const item = await this.prisma.transaccion.findUnique({
      where: { id },
      include: { categoria: true },
    });

    if (!item) {
      throw new NotFoundException(`La transacción ${id} no existe`);
    }

    return item;
  }

  update(id: number, dto: UpdateTransaccionDto) {
    return this.prisma.transaccion.update({ where: { id }, data: dto });
  }

  remove(id: number) {
    return this.prisma.transaccion.delete({ where: { id } });
  }
}