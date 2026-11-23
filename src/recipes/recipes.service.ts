import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateRecipeDto } from './dto/create-recipe.dto.js';
import { UpdateRecipeDto } from './dto/update-recipe.dto.js';

@Injectable()
export class RecipesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(category?: string) {
    return this.prisma.recipe.findMany({
      where: category ? { category } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async count() {
    const total = await this.prisma.recipe.count();
    return { total };
  }

  async findOne(id: number) {
    const recipe = await this.prisma.recipe.findUnique({
      where: { id },
    });
    if (!recipe) {
      throw new NotFoundException(`Resep dengan id ${id} tidak ditemukan`);
    }
    return recipe;
  }

  create(dto: CreateRecipeDto) {
    return this.prisma.recipe.create({
      data: {
        title: dto.title,
        author: dto.author ?? 'Pengguna DapurKita',
        category: dto.category ?? 'Makanan Utama',
        description: dto.description,
        ingredients: dto.ingredients,
        steps: dto.steps,
        imageUrl: dto.imageUrl ?? null,
      },
    });
  }

  async update(id: number, dto: UpdateRecipeDto) {
    await this.findOne(id);
    return this.prisma.recipe.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.recipe.delete({
      where: { id },
    });
  }
}
