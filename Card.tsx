
import React from 'react';

export function Card({ className='', children }: React.PropsWithChildren<{className?: string}>) {
  return <div className={['rounded-2xl border border-neutral-200 bg-white', className].join(' ')}>{children}</div>;
}
export function CardContent({ className='', children }: React.PropsWithChildren<{className?: string}>) {
  return <div className={['p-6', className].join(' ')}>{children}</div>;
}
export function CardHeader({ className='', children }: React.PropsWithChildren<{className?: string}>) {
  return <div className={['p-6 border-b border-neutral-200', className].join(' ')}>{children}</div>;
}
