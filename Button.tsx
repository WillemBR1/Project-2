
import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
};

const sizeMap = {
  sm: 'px-3 py-1.5 text-sm rounded-xl',
  md: 'px-4 py-2 text-sm rounded-2xl',
  lg: 'px-5 py-2.5 text-base rounded-2xl',
  xl: 'px-6 py-3 text-lg rounded-2xl'
};

export function Button({ variant='solid', size='md', className='', ...props }: Props) {
  let base = 'inline-flex items-center justify-center font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
  let styles =
    variant === 'solid' ? 'bg-ggreen-600 text-white hover:bg-ggreen-700 focus-visible:ring-ggreen-600' :
    variant === 'outline' ? 'border border-ggreen-600 text-ggreen-700 hover:bg-emerald-50 focus-visible:ring-ggreen-600' :
    'text-neutral-700 hover:bg-neutral-100 focus-visible:ring-neutral-500';
  return <button className={[base, styles, sizeMap[size], className].join(' ')} {...props} />;
}
