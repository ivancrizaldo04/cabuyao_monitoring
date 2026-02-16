import React from 'react';
import { Mail, Lock } from 'lucide-react';

interface FormInputProps {
  type: 'email' | 'password' | 'text';
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: 'email' | 'lock';
  label?: string;
  error?: string;
  required?: boolean;
}

/**
 * FormInput Component
 * 
 * Design: Minimalist input with bottom border and icon indicators
 * - Clean, readable design with proper spacing
 * - Icon support for email and password fields
 * - Error state handling
 * - Accessibility-focused with labels
 */
export default function FormInput({
  type,
  placeholder,
  value,
  onChange,
  icon,
  label,
  error,
  required = false,
}: FormInputProps) {
  const getIcon = () => {
    switch (icon) {
      case 'email':
        return <Mail className="w-5 h-5 text-[#C84C3C]" />;
      case 'lock':
        return <Lock className="w-5 h-5 text-[#C84C3C]" />;
      default:
        return null;
    }
  };

  return (
    <div className="mb-6">
      {label && (
        <label className="block text-sm font-medium text-[#2C3E50] mb-2">
          {label}
          {required && <span className="text-[#C84C3C]">*</span>}
        </label>
      )}
      
      <div className="relative">
        <div className="flex items-center border-b-2 border-[#E8E4E0] focus-within:border-[#C84C3C] transition-colors duration-200 pb-2">
          {icon && <div className="mr-3">{getIcon()}</div>}
          
          <input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="flex-1 bg-transparent outline-none text-[#2C3E50] placeholder-[#9CA3AF] text-base"
            style={{ fontFamily: 'Inter, sans-serif' }}
            required={required}
          />
        </div>
      </div>

      {error && (
        <p className="text-sm text-[#C84C3C] mt-2" style={{ fontFamily: 'Inter, sans-serif' }}>
          {error}
        </p>
      )}
    </div>
  );
}
