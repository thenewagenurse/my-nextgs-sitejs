import * as React from 'react';
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { className?: string };
export function Button({ className = '', ...props }: Props) {
  return <button {...props} className={`px-5 py-2 font-semibold rounded ${className}`} />;
}