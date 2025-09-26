export const categories = ['Dairy', 'Meat', 'Fruit', 'Vegetable', 'Pantry', 'Other'] as const;

export type Category = (typeof categories)[number];

export type PantryItem = {
  id: string;
  name: string;
  purchaseDate: string;
  expirationDate: string;
  category: Category;
  notes?: string;
};
