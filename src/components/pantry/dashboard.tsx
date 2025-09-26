'use client';

import type { PantryItem, Category } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { categories } from '@/lib/types';
import { PantryItemCard } from '@/components/pantry/item-card';
import { EmptyPantry } from '@/components/pantry/empty-pantry';

interface PantryDashboardProps {
  items: PantryItem[];
  deleteItem: (id: string) => void;
  updateItem: (item: PantryItem) => void;
}

const allCategories = ['All', ...categories];

export default function PantryDashboard({ items, deleteItem, updateItem }: PantryDashboardProps) {
  if (items.length === 0) {
    return <EmptyPantry />;
  }

  return (
    <Tabs defaultValue="All" className="w-full">
      <TabsList className="grid w-full grid-cols-3 sm:grid-cols-4 md:grid-cols-7">
        {allCategories.map((category) => (
          <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
        ))}
      </TabsList>
      {allCategories.map((category) => {
        const filteredItems = category === 'All'
          ? items
          : items.filter((item) => item.category === category);

        return (
          <TabsContent key={category} value={category}>
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredItems.map((item) => (
                  <PantryItemCard key={item.id} item={item} onDelete={deleteItem} onUpdate={updateItem} />
                ))}
              </div>
            ) : (
              <div className="mt-16 text-center text-muted-foreground">
                <p>No items in the "{category}" category.</p>
              </div>
            )}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
