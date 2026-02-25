'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface FormActionsBarProps extends React.HTMLAttributes<HTMLDivElement> { }

export function FormActionsBar({ className, children, ...props }: FormActionsBarProps) {
    return (
        <div
            className={cn(
                'fixed bottom-0 left-0 right-0 z-50 flex items-center justify-end gap-4 border-t bg-background p-4 md:left-64',
                className
            )}
            {...props}>
            {children}
        </div>
    );
}
