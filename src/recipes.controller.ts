import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recipe } from './recipe.entity.js';
import { RecipeDto } from './recipe.dto.js';

@Controller('recipes')
export class RecipesController {
  constructor(@InjectRepository(Recipe) private recipesRepository: Repository<Recipe>) {}

  @Get()
  findAll() {
    return this.recipesRepository.find();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.recipesRepository.findOneBy({ id });
  }

  @Post()
  create(@Body() dto: RecipeDto) {
    return this.recipesRepository.save(dto);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() dto: RecipeDto) {
    return this.recipesRepository.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.recipesRepository.delete(id);
  }
}
