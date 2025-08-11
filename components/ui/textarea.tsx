import * as React from 'react';
type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { className?: string };
export function Textarea({ className = '', ...props }: Props) {
  return <textarea {...props} className={`w-full border rounded-xl px-3 py-2 outline-none ${className}`} />;
}