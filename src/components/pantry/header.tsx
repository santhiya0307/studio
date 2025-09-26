'use client';

import type { PantryItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { AddItemDialog } from '@/components/pantry/add-item-dialog';
import { RecipeSuggestionsDialog } from '@/components/pantry/recipe-suggestions-dialog';
import { Package, Plus } from 'lucide-react';

interface HeaderProps {
  addItem: (item: Omit<PantryItem, 'id'>) => void;
  expiringItems: PantryItem[];
}

export default function Header({ addItem, expiringItems }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 w-full border-b bg-background/90 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: 'hsl(var(--primary))' }}>
            <Package className="h-6 w-6 text-primary-foreground" />
          </div>
          <h1 className="font-headline text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            PantryPal
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <RecipeSuggestionsDialog expiringItems={expiringItems} />
          <AddItemDialog addItem={addItem}>
            <Button>
              <Plus className="-ml-1 mr-2 h-4 w-4" />
              Add Item
            </Button>
          </AddItemDialog>
        </div>
      </div>
    </header>
  );
}
