
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'default' | 'primary';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'default', ...props }) => {
  const baseClasses = "px-6 py-2 rounded-md font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variantClasses = {
    default: "bg-slate-700 text-slate-200 hover:bg-slate-600 focus:ring-slate-500",
    primary: "bg-sky-500 text-white hover:bg-sky-600 focus:ring-sky-400 shadow-lg shadow-sky-500/20"
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
