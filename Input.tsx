
import React from 'react';

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string; hint?: string };
export function Input({ label, hint, className='', ...props }: Props) {
  return (
    <label className="grid gap-1 text-sm">
      {label && <span className="font-medium">{label}</span>}
      <input className={['rounded-xl border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ggreen-600', className].join(' ')} {...props} />
      {hint && <span className="text-neutral-500">{hint}</span>}
    </label>
  );
}
