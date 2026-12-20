import { IsString, MaxLength, MinLength } from 'class-validator';

export class ParseRecipeDto {
  @IsString()
  @MinLength(3, { message: 'Prompt minimal 3 karakter.' })
  @MaxLength(500, { message: 'Prompt maksimal 500 karakter.' })
  text!: string;
}
