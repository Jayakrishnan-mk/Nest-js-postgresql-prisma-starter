import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ExampleService {
  constructor(private readonly prisma: PrismaService) {}

  async createExample(data: any) {
    return this.prisma.example.create({ data });
  }

  async findAllExamples() {
    return this.prisma.example.findMany();
  }

  async findExampleById(id: number) {
    return this.prisma.example.findUnique({ where: { id } });
  }

  async updateExample(id: number, data: any) {
    return this.prisma.example.update({
      where: { id },
      data,
    });
  }

  async deleteExample(id: number) {
    return this.prisma.example.delete({ where: { id } });
  }
}