import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const divisaOpcion = {
  CLP: '$',
  EUR: '€',
  USD: 'US$'
};

export type TDivisaKey = keyof typeof divisaOpcion;
