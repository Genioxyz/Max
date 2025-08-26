import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '../utils';

export type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
} & ComponentPropsWithoutRef<'button'>;

export function Button({ variant = 'primary', className, disabled, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'py-1 px-4 rounded shadow transition-all',
        {
          // Primary variant
          'bg-primary hover:opacity-80 text-neutral-light hover:scale-105': variant === 'primary' && !disabled,
          'bg-neutral-light text-neutral-dark cursor-not-allowed': variant === 'primary' && disabled,

          // Secondary variant
          'bg-secondary hover:opacity-80 text-neutral-dark hover:scale-105':
            variant === 'secondary' && !disabled,
          'bg-neutral-light text-neutral-dark cursor-not-allowed': variant === 'secondary' && disabled,

          // Danger variant
          'bg-accent hover:opacity-80 text-neutral-light hover:scale-105': variant === 'danger' && !disabled,
          'bg-neutral-light text-neutral-dark cursor-not-allowed': variant === 'danger' && disabled,
        },
        className,
      )}
      disabled={disabled}
      {...props}>
      {children}
    </button>
  );
}
