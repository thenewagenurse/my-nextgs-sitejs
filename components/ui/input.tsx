import * as React from 'react';
type Props = React.InputHTMLAttributes<HTMLInputElement> & { className?: string };
export function Input({ className = '', ...props }: Props) {
  return <input {...props} className={`w-full border rounded-xl px-3 py-2 outline-none ${className}`} />;
}