import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransaccionDto } from './dto/create-transaccione.dto';
import { UpdateTransaccionDto } from './dto/update-transaccione.dto';
import { FiltrarTransaccionesDto } from './dto/filtrar-transacciones.dto';

@Injectable()
export class TransaccionesService {
  constructor(private readonly prisma: PrismaService) {}

  crear(dto: CreateTransaccionDto, usuarioId: number) {
    return this.prisma.transaccion.create({
      data: {
        descripcion: dto.descripcion,
        monto: dto.monto,
        tipo: dto.tipo,
        categoriaId: dto.categoriaId,
        usuarioId,
      },
      include: { categoria: true },
    });
  }

  async obtenerMias(usuarioId: number, filtros: FiltrarTransaccionesDto) {
    return this.listarConFiltros(filtros, { usuarioId }, { categoria: true });
  }

  async obtenerTodasAdminConFiltros(filtros: FiltrarTransaccionesDto) {
    return this.listarConFiltros(filtros, {}, {
      categoria: true,
      usuario: { select: { id: true, nombre: true, email: true } },
    });
  }

  private async listarConFiltros(
    filtros: FiltrarTransaccionesDto,
    whereBase: Prisma.TransaccionWhereInput,
    include: Prisma.TransaccionInclude,
  ) {
    const { pagina = 1, limite = 10 } = filtros;
    const where: Prisma.TransaccionWhereInput = {
      ...whereBase,
      ...this.construirFiltros(filtros),
    };

    const [datos, total] = await Promise.all([
      this.prisma.transaccion.findMany({
        where,
        include,
        orderBy: { fecha: 'desc' },
        skip: (pagina - 1) * limite,
        take: limite,
      }),
      this.prisma.transaccion.count({ where }),
    ]);

    return {
      datos,
      meta: { pagina, limite, total, totalPaginas: Math.ceil(total / limite) },
    };
  }

  private construirFiltros(
    filtros: FiltrarTransaccionesDto,
  ): Prisma.TransaccionWhereInput {
    const { tipo, desde, hasta } = filtros;

    return {
      ...(tipo && { tipo }),
      ...(desde || hasta
        ? {
            fecha: {
              ...(desde && { gte: new Date(`${desde}T00:00:00.000Z`) }),
              ...(hasta && { lte: new Date(`${hasta}T23:59:59.999Z`) }),
            },
          }
        : {}),
    };
  }

  async obtenerUna(id: number, usuarioId: number) {
    const transaccion = await this.prisma.transaccion.findUnique({
      where: { id },
      include: { categoria: true },
    });

    if (!transaccion) {
      throw new NotFoundException('La transacción no existe');
    }

    if (transaccion.usuarioId !== usuarioId) {
      throw new ForbiddenException('Esta transacción no es tuya');
    }

    return transaccion;
  }

  async actualizar(
    id: number,
    dto: UpdateTransaccionDto,
    usuarioId: number,
  ) {
    await this.obtenerUna(id, usuarioId);
    return this.prisma.transaccion.update({
      where: { id },
      data: dto,
      include: { categoria: true },
    });
  }

  async eliminar(id: number, usuarioId: number) {
    await this.obtenerUna(id, usuarioId);
    return this.prisma.transaccion.delete({ where: { id } });
  }
}