import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';

@Injectable()
export class CategoriasService {
  constructor(private readonly prisma: PrismaService) {}
  create(dto: CreateCategoriaDto) { return this.prisma.categoria.create({ data: dto }); }
  findAll() { return this.prisma.categoria.findMany(); }
  async findOne(id: number) {
    const categoria = await this.prisma.categoria.findUnique({ where: { id } });
    if (!categoria) throw new NotFoundException(`La categoría ${id} no existe`);
    return categoria;
  }
  update(id: number, dto: UpdateCategoriaDto) {
    return this.prisma.categoria.update({ where: { id }, data: dto });
  }
  remove(id: number) { return this.prisma.categoria.delete({ where: { id } }); }
}
