'use client';

import Image from 'next/image';
import type { PantryItem } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { categoryIcons } from '@/lib/icons';
import { getExpirationStatus } from '@/lib/utils';
import { CalendarIcon, MoreHorizontal, Trash2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { format } from 'date-fns';

interface PantryItemCardProps {
  item: PantryItem;
  onDelete: (id: string) => void;
  onUpdate: (item: PantryItem) => void;
}

export function PantryItemCard({ item, onDelete }: PantryItemCardProps) {
  const Icon = categoryIcons[item.category] || categoryIcons['Other'];
  const { label, variant } = getExpirationStatus(item.expirationDate);
  const placeholder = PlaceHolderImages.find((p) => p.id === item.category) ?? PlaceHolderImages.find((p) => p.id === 'Other');

  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="relative p-0">
        {placeholder && (
          <Image
            src={placeholder.imageUrl}
            alt={item.name}
            width={400}
            height={300}
            className="aspect-[4/3] w-full object-cover"
            data-ai-hint={placeholder.imageHint}
          />
        )}
        <div className="absolute right-2 top-2">
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="h-8 w-8 rounded-full bg-background/70 backdrop-blur-sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onDelete(item.id)} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <Badge variant="outline" className="mb-2 flex w-fit items-center gap-2">
            <Icon className="h-4 w-4" />
            {item.category}
        </Badge>
        <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
        {item.notes && <CardDescription className="mt-1">{item.notes}</CardDescription>}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Badge variant={variant} className="w-full justify-center p-2">
          <CalendarIcon className="mr-2 h-4 w-4" />
          {label} ({format(new Date(item.expirationDate), 'MMM dd')})
        </Badge>
      </CardFooter>
    </Card>
  );
}
