
import React from 'react';
type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string };
export function Textarea({ label, className='', ...props }: Props) {
  return (
    <label className="grid gap-1 text-sm">
      {label && <span className="font-medium">{label}</span>}
      <textarea className={['rounded-xl border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ggreen-600', className].join(' ')} {...props} />
    </label>
  );
}
