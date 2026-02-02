import { ButtonHTMLAttributes, forwardRef } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'sand';
type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-teal-600 text-white hover:bg-teal-700 hover:shadow-md active:bg-teal-800 focus-visible:outline-teal-600',
  secondary:
    'bg-white text-linden-600 border border-linden-300 hover:bg-linden-50 hover:border-linden-400 active:bg-linden-100 focus-visible:outline-teal-600',
  ghost:
    'bg-transparent text-linden-600 hover:bg-linden-50 hover:underline hover:underline-offset-4 active:bg-linden-100 focus-visible:outline-teal-600',
  sand:
    'bg-sand-400 text-white hover:bg-sand-500 hover:shadow-md active:bg-sand-600 focus-visible:outline-sand-400',
};

const sizeStyles: Record<ButtonSize, string> = {
  small: 'px-4 py-2 text-sm min-h-[36px]',
  medium: 'px-6 py-3 text-base min-h-[44px]',
  large: 'px-8 py-4 text-lg min-h-[52px]',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      fullWidth = false,
      className = '',
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center gap-2
          rounded-sm font-medium
          transition-all duration-150
          focus-visible:outline-2 focus-visible:outline-offset-2
          disabled:cursor-not-allowed disabled:opacity-50
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
