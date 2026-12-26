import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const variants = cva(
  'button inline-flex items-center justify-center gap-3 rounded-full font-medium transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: { default: 'bright', outline: 'outline-button' },
      size: { default: 'h-12 px-6', sm: 'h-10 px-5' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);
type Props = React.ComponentProps<'button'> & VariantProps<typeof variants> & { asChild?: boolean };
export function Button({ asChild, variant, size, className, ...props }: Props) {
  const Component = asChild ? Slot : 'button';
  return <Component className={cn(variants({ variant, size }), className)} {...props} />;
}
