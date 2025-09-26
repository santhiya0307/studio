'use client';

import { useState, useMemo } from 'react';
import type { PantryItem } from '@/lib/types';
import { initialPantryItems } from '@/lib/data';
import Header from '@/components/pantry/header';
import PantryDashboard from '@/components/pantry/dashboard';

export default function Home() {
  const [items, setItems] = useState<PantryItem[]>(() => initialPantryItems);

  const addItem = (item: Omit<PantryItem, 'id'>) => {
    const newItem = { ...item, id: crypto.randomUUID() };
    setItems((prevItems) => [...prevItems, newItem].sort((a, b) => new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime()));
  };

  const deleteItem = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };
  
  const updateItem = (updatedItem: PantryItem) => {
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === updatedItem.id ? updatedItem : item))
      .sort((a, b) => new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime())
    );
  };
  
  const expiringSoonItems = useMemo(() => {
    const now = new Date();
    return items.filter(item => {
      const expDate = new Date(item.expirationDate);
      const diffDays = (expDate.getTime() - now.getTime()) / (1000 * 3600 * 24);
      return diffDays >= 0 && diffDays <= 7;
    });
  }, [items]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header addItem={addItem} expiringItems={expiringSoonItems} />
      <main className="container mx-auto flex-grow p-4 md:p-6">
        <PantryDashboard items={items} deleteItem={deleteItem} updateItem={updateItem} />
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        <p>Welcome to PantryPal, your smart solution to reduce food waste.</p>
      </footer>
    </div>
  );
}
