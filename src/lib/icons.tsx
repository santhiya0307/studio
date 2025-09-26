import { Apple, Beef, Carrot, Milk, Package, Wheat } from 'lucide-react';
import type { Category } from './types';

export const categoryIcons: Record<Category, React.ElementType> = {
  Fruit: Apple,
  Meat: Beef,
  Vegetable: Carrot,
  Dairy: Milk,
  Pantry: Wheat,
  Other: Package,
};
