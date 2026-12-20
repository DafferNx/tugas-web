export type RecipeCategory =
  | 'Makanan Utama'
  | 'Camilan'
  | 'Minuman'
  | 'Makanan Penutup';

export interface ParsedRecipe {
  title: string;
  category: RecipeCategory;
  description: string;
  ingredients: string;
  steps: string;
}
