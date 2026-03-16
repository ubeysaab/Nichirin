import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils";


export const buttonVariants = cva("inline-flex items-center justify-center cursor-pointer rounded-md font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:select-none disabled:cursor-not-allowed",
  {
    variants: {
      intent: {
        primary: "bg-primary text-white hover:bg-primary/90",
        outline: "border border-input bg-background hover:bg-accent",
        danger: "bg-destructive text-white hover:bg-destructive/90",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      look: {
        solid: " border-1 ",
        outline: "border-2 bg-transparent",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 py-2",
        lg: "h-12 px-8 text-lg",
      },
    }, defaultVariants: {
      intent: "primary",
      look: 'solid',
      size: "md"
    },
    compoundVariants: [
      {
        intent: "primary",
        look: "outline",
        // This class ONLY gets added if intent is primary AND look is outline
        class: "text-blue-600 border-blue-600 hover:bg-blue-50",
      },
      {
        intent: "danger",
        look: "outline",
        class: "text-red-600 border-red-600 hover:bg-red-50",
      },
    ],
  });

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> { } // This pulls the types from CVA!

export const Button = ({ className, intent, look, size, ...props }: ButtonProps) => {
  return (
    <button
      // buttonVariants() creates the string, cn() merges it with any extra className
      className={cn(buttonVariants({ intent, look, size, className }))}
      {...props}
    />
  );
};

































// import type { ResponsiveProp } from "../../types";
// import { cn, resolveResponsive } from "../../utils"
// import { type ButtonHTMLAttributes } from "react";


// // 1. We tell TS: "A Button can ONLY be one of these colors"
// type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger' | 'secondary';

// // 2. We tell TS: "A Button can ONLY be one of these sizes"
// type ButtonSize = ResponsiveProp<'sm' | 'md' | 'lg'>

// // 3. This is the "Passport" for our Component.
// // It lists everything the button IS ALLOWED to have.
// interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
//   variant?: ButtonVariant; // The '?' means it is optional
//   size?: ButtonSize;
// }

// export const Button = ({
//   variant = 'primary',
//   size = 'md',
//   className,
//   ...props
// }: ButtonProps) => {

//   // These are like "Styles Recipes"
//   const variants: Record<ButtonVariant, string> = {
//     ghost: "bg-transparent text-gray-600",
//     primary: "bg-primary text-primary-foreground hover:opacity-90",
//     secondary: "bg-secondary text-secondary-foreground hover:opacity-80",
//     danger: "bg-destructive text-destructive-foreground hover:opacity-90",
//     outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
//   };

//   const sizes = {
//     sm: "px-2 py-1 text-red-700 text-sm",
//     md: "px-4  text-yellow-700 py-2",
//     lg: "px-6 py-3 text-blue-700 text-lg"
//   };

//   return (
//     <button
//       className={cn(
//         "rounded-md font-bold transition-all", // Base styles
//         variants[variant],                    // Pick the color
//         resolveResponsive(size, sizes),                          // Pick the size
//         className                             // Add extra styles if needed
//       )}
//       {...props}                              // Everything else (like onClick)
//     />
//   );
// };

// export default Button