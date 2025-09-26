import type { PantryItem } from './types';

export const initialPantryItems: PantryItem[] = [
  {
    id: '1',
    name: 'Organic Milk',
    purchaseDate: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
    expirationDate: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString(),
    category: 'Dairy',
    notes: 'Whole milk',
  },
  {
    id: '2',
    name: 'Free-range Eggs',
    purchaseDate: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
    expirationDate: new Date(new Date().setDate(new Date().getDate() + 18)).toISOString(),
    category: 'Dairy',
  },
  {
    id: '3',
    name: 'Chicken Breast',
    purchaseDate: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
    expirationDate: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString(),
    category: 'Meat',
    notes: '2 lbs package',
  },
  {
    id: '4',
    name: 'Granny Smith Apples',
    purchaseDate: new Date(new Date().setDate(new Date().getDate() - 7)).toISOString(),
    expirationDate: new Date(new Date().setDate(new Date().getDate() + 10)).toISOString(),
    category: 'Fruit',
  },
  {
    id: '5',
    name: 'Baby Spinach',
    purchaseDate: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(),
    expirationDate: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(),
    category: 'Vegetable',
  },
  {
    id: '6',
    name: 'Spaghetti',
    purchaseDate: new Date(new Date().setMonth(new Date().getMonth() - 2)).toISOString(),
    expirationDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString(),
    category: 'Pantry',
  },
  {
    id: '7',
    name: 'Cheddar Cheese',
    purchaseDate: new Date(new Date().setDate(new Date().getDate() - 10)).toISOString(),
    expirationDate: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString(),
    category: 'Dairy',
    notes: 'Sharp cheddar block',
  },
  {
    id: '8',
    name: 'Avocado',
    purchaseDate: new Date(new Date().setDate(new Date().getDate() - 4)).toISOString(),
    expirationDate: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
    category: 'Fruit',
    notes: 'Expired yesterday, check for use.',
  },
];
