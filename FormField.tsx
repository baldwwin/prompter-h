import React from 'react';

interface FormFieldProps {
  label: string;
  hint: string;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({ label, hint, children }) => {
  return (
    <div>
      <label className="block text-lg font-semibold text-cyan-400">{label}</label>
      <p className="text-sm text-cyan-600 mb-2">{hint}</p>
      {children}
    </div>
  );
};
