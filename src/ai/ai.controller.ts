import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service.js';
import { ParseRecipeDto } from './dto/parse-recipe.dto.js';
import { AiAuthGuard } from './guards/ai-auth.guard.js';

@UseGuards(AiAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate-recipe')
  generateRecipe(@Body() dto: ParseRecipeDto) {
    return this.aiService.generateRecipe(dto.text);
  }
}
