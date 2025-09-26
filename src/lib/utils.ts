import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { differenceInDays, formatDistanceToNowStrict, isPast } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getExpirationStatus(expirationDate: string | Date) {
  const now = new Date();
  const expDate = new Date(expirationDate);
  const daysLeft = differenceInDays(expDate, now);

  if (isPast(expDate) && daysLeft < 0) {
    return {
      label: `Expired ${formatDistanceToNowStrict(expDate, { addSuffix: true })}`,
      color: 'bg-red-200 border-red-400 text-red-800',
      variant: 'destructive' as const,
    };
  }
  
  if (daysLeft <= 3) {
    return {
      label: `Expires in ${daysLeft} day${daysLeft === 1 ? '' : 's'}`,
      color: 'bg-destructive/20 border-destructive/50 text-destructive',
      variant: 'destructive' as const,
    };
  }
  
  if (daysLeft <= 7) {
    return {
      label: `Expires in ${daysLeft} days`,
      color: 'bg-accent/20 border-accent/50 text-accent-foreground',
      variant: 'accent' as const,
    };
  }
  
  return {
    label: `Expires in ${formatDistanceToNowStrict(expDate)}`,
    color: 'bg-secondary border-transparent text-secondary-foreground',
    variant: 'default' as const,
  };
}
