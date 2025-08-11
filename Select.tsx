
import React from 'react';
type Props = React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string };
export function Select({ label, className='', children, ...props }: Props) {
  return (
    <label className="grid gap-1 text-sm">
      {label && <span className="font-medium">{label}</span>}
      <select className={['rounded-xl border border-neutral-300 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-ggreen-600', className].join(' ')} {...props}>
        {children}
      </select>
    </label>
  );
}
