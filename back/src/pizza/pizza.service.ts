import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePizzaDto } from './dto/create-pizza.dto';
import { UpdatePizzaDto } from './dto/update-pizza.dto';
@Injectable()
export class PizzaService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePizzaDto) {
    return this.prisma.pizza.create({
      data: dto,
    });
  }

  async findAll() {
    return this.prisma.pizza.findMany();
  }

  async findOne(id: number) {
    return this.prisma.pizza.findUnique({ where: { id } });
  }

  async update(id: number, data: UpdatePizzaDto) {
    return this.prisma.pizza.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return this.prisma.pizza.delete({ where: { id } });
  }
}
