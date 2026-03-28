// components/FormField.js - Reusable labeled input/select field
import React from 'react';

const inputClass =
  'w-full bg-surface2 border border-border rounded-lg px-3.5 py-2.5 text-white text-sm font-body placeholder-muted outline-none transition-all duration-200 focus:border-accent focus:ring-2 focus:ring-accent/20';

export function FormField({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-muted uppercase tracking-wider">{label}</label>
      {children}
    </div>
  );
}

export function Input({ label, ...props }) {
  return (
    <FormField label={label}>
      <input className={inputClass} {...props} />
    </FormField>
  );
}

export function Select({ label, children, ...props }) {
  return (
    <FormField label={label}>
      <select className={`${inputClass} bg-surface2`} {...props}>
        {children}
      </select>
    </FormField>
  );
}

export function FormFooter({ children }) {
  return (
    <p className="text-center text-xs text-muted mt-2">{children}</p>
  );
}
