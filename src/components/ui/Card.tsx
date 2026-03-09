import * as React from 'react';
import { cn } from '@/lib/utils';

const Card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('rounded-2xl border border-zinc-200 bg-white text-zinc-950 shadow-sm', className)}
      {...props}
    />
  )
);
Card.displayName = 'Card';

export { Card };
