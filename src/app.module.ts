import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity.js';
import { Recipe } from './recipe.entity.js';
import { UsersController } from './users.controller.js';
import { RecipesController } from './recipes.controller.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '12345',
      database: 'recipes_api',
      entities: [User, Recipe],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([User, Recipe]),
  ],
  controllers: [UsersController, RecipesController],
})
export class AppModule {}
