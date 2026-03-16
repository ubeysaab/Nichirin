import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}





export function resolveResponsive(prop: any, map: Record<string, string>, defaultValue: string = 'md') {
  if (typeof prop === 'string') return map[prop];

  const classes = [];

  // 1. Handle Base (Mobile)
  const baseValue = prop?.base || (typeof prop === 'object' ? undefined : defaultValue);
  if (baseValue && map[baseValue]) {
    classes.push(map[baseValue]);
  }

  // 2. A helper to add prefixes to EVERY class in the string
  const addPrefix = (breakpoint: string, sizeKey: string) => {
    const rawClasses = map[sizeKey];
    if (!rawClasses) return '';
    // Split "px-6 py-3" into ["px-6", "py-3"], then add "md:" to each
    return rawClasses.split(' ').map(cls => `${breakpoint}:${cls}`).join(' ');
  };

  if (prop?.sm) classes.push(addPrefix('sm', prop.sm));
  if (prop?.md) classes.push(addPrefix('md', prop.md));
  if (prop?.lg) classes.push(addPrefix('lg', prop.lg));
  if (prop?.xl) classes.push(addPrefix('xl', prop.xl));

  return classes.join(' ');
}