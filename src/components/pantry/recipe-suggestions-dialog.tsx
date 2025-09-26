'use client';

import { useState } from 'react';
import { provideRecipeSuggestions } from '@/ai/flows/provide-recipe-suggestions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { CookingPot, Loader2 } from 'lucide-react';
import type { PantryItem } from '@/lib/types';
import { Badge } from '../ui/badge';

interface RecipeSuggestionsDialogProps {
  expiringItems: PantryItem[];
}

export function RecipeSuggestionsDialog({ expiringItems }: RecipeSuggestionsDialogProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [recipes, setRecipes] = useState<string[]>([]);
  const { toast } = useToast();

  const handleFetchRecipes = async () => {
    if (expiringItems.length === 0) {
      toast({
        title: 'No expiring items',
        description: 'Add some items that are expiring soon to get recipe ideas.',
      });
      return;
    }
    
    setIsLoading(true);
    setRecipes([]);
    try {
      const result = await provideRecipeSuggestions({
        expiringFoodItems: expiringItems.map(item => item.name),
      });
      setRecipes(result.recipes);
    } catch (error) {
      console.error('Failed to get recipe suggestions:', error);
      toast({
        title: 'Error',
        description: 'Could not fetch recipe suggestions. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const onOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (isOpen) {
      handleFetchRecipes();
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" disabled={expiringItems.length === 0}>
          <CookingPot className="mr-2 h-4 w-4" />
          Get Recipes
          {expiringItems.length > 0 && <Badge variant="destructive" className="ml-2">{expiringItems.length}</Badge>}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Recipe Ideas</DialogTitle>
          <DialogDescription>
            Use up your expiring items with these delicious recipes. Based on: {expiringItems.map(i => i.name).join(', ')}.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-72 w-full pr-4">
          {isLoading ? (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-4 text-muted-foreground">Thinking of tasty recipes...</p>
            </div>
          ) : recipes.length > 0 ? (
            <ul className="space-y-4">
              {recipes.map((recipe, index) => (
                <li key={index} className="rounded-md border p-4 text-sm">
                  {recipe}
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="text-center text-muted-foreground">No recipe suggestions found. Try again with different items.</p>
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
