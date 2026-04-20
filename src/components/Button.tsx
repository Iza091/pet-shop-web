import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  loading = false,
  className = '',
  disabled,
  ...props 
}) => {
  const variants = {
    primary: 'bg-green-500 hover:bg-green-600 text-white',
    secondary: 'bg-gray-500 hover:bg-gray-600 text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  };

  return (
    <button
      className={`w-full py-2 px-4 rounded-lg font-semibold transition ${variants[variant]} ${
        loading || disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
      disabled={loading || disabled}
      {...props}
    >
      {loading ? 'Cargando...' : children}
    </button>
  );
};