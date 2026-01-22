import React from 'react';
import './Button.scss';

/**
 * Button Component
 * Styled with Tailwind CSS utility classes and custom SCSS
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  onClick,
  className = '',
  useScssStyles = false, // Toggle between Tailwind and SCSS styles
  ...props
}) => {
  // Tailwind-based styles
  const tailwindBaseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

  const tailwindVariants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-400',
    success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-blue-500',
  };

  const tailwindSizes = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-base',
    large: 'px-6 py-3 text-lg',
  };

  const disabledStyles = 'opacity-50 cursor-not-allowed';

  // SCSS-based classes
  const scssClasses = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    disabled && 'btn--disabled',
    loading && 'btn--loading',
    className,
  ].filter(Boolean).join(' ');

  // Tailwind-based classes
  const tailwindClasses = [
    tailwindBaseStyles,
    tailwindVariants[variant] || tailwindVariants.primary,
    tailwindSizes[size] || tailwindSizes.medium,
    disabled && disabledStyles,
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      className={useScssStyles ? scssClasses : tailwindClasses}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
