import { icons } from "lucide-react";

// 
export type lucideIconsNamesT = keyof typeof icons;


export type ResponsiveProp<T> = T | {
  /** 📱 Mobile (Default) - Applies to all screen sizes unless overridden. */
  base?: T;
  /** Tablet screen size 40 rem */
  sm?: T;
  /** Laptop screen size 48 rem*/
  md?: T;
  /** Desktop screen size 64 rem */
  lg?: T;
  /**  screen size 80 rem */
  xl?: T;
  /**  screen size 96 rem */
  xxl?: T;
};