/**
 * Smart LMS Button Component
 * A highly accessible, customizable button component with multiple variants and states
 */

import React, { forwardRef, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn, generateId } from '../../utils';
import { ButtonProps } from '../../types';

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      state = 'default',
      icon,
      iconPosition = 'left',
      fullWidth = false,
      onClick,
      type = 'button',
      loadingText = 'Loading...',
      className,
      testId,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const buttonId = useRef(generateId('button')).current;
    const isDisabled = disabled || state === 'disabled' || state === 'loading';

    // Focus management for accessibility
    useEffect(() => {
      if (buttonRef.current && props.autoFocus) {
        buttonRef.current.focus();
      }
    }, [props.autoFocus]);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (!isDisabled && onClick) {
        onClick(event);
      }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
      // Handle Enter and Space key activation
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (!isDisabled && onClick) {
          onClick(event as any);
        }
      }
    };

    const baseClasses = cn(
      // Base styles
      'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
      // Size variants
      {
        'px-3 py-1.5 text-sm': size === 'sm',
        'px-4 py-2 text-sm': size === 'md',
        'px-6 py-3 text-base': size === 'lg',
        'px-8 py-4 text-lg': size === 'xl',
      },
      // Width
      {
        'w-full': fullWidth,
      },
      // State variants
      {
        'opacity-50 cursor-not-allowed': isDisabled,
        'cursor-pointer': !isDisabled,
      },
      // Variant styles
      {
        // Primary
        'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 active:bg-blue-800':
          variant === 'primary' && !isDisabled,
        // Secondary
        'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500 active:bg-gray-800':
          variant === 'secondary' && !isDisabled,
        // Outline
        'border-2 border-blue-600 text-blue-600 bg-transparent hover:bg-blue-50 focus:ring-blue-500 active:bg-blue-100':
          variant === 'outline' && !isDisabled,
        // Ghost
        'text-blue-600 bg-transparent hover:bg-blue-50 focus:ring-blue-500 active:bg-blue-100':
          variant === 'ghost' && !isDisabled,
        // Danger
        'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 active:bg-red-800':
          variant === 'danger' && !isDisabled,
      },
      className
    );

    const iconClasses = cn(
      'flex-shrink-0',
      {
        'w-4 h-4': size === 'sm',
        'w-5 h-5': size === 'md',
        'w-6 h-6': size === 'lg',
        'w-7 h-7': size === 'xl',
      },
      {
        'mr-2': iconPosition === 'left' && children,
        'ml-2': iconPosition === 'right' && children,
      }
    );

    const loadingIcon = (
      <Loader2 className={cn(iconClasses, 'animate-spin')} aria-hidden="true" />
    );

    const buttonContent = (
      <>
        {state === 'loading' && loadingIcon}
        {state !== 'loading' && icon && iconPosition === 'left' && (
          <span className={iconClasses} aria-hidden="true">
            {icon}
          </span>
        )}
        {state === 'loading' ? (
          <span className="sr-only">{loadingText}</span>
        ) : (
          children
        )}
        {state !== 'loading' && icon && iconPosition === 'right' && (
          <span className={iconClasses} aria-hidden="true">
            {icon}
          </span>
        )}
      </>
    );

    return (
      <motion.button
        ref={ref || buttonRef}
        id={buttonId}
        type={type}
        className={baseClasses}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        disabled={isDisabled}
        data-testid={testId}
        aria-disabled={isDisabled}
        aria-describedby={props['aria-describedby']}
        aria-expanded={props['aria-expanded']}
        aria-controls={props['aria-controls']}
        aria-live={props['aria-live']}
        whileHover={!isDisabled ? { scale: 1.02 } : {}}
        whileTap={!isDisabled ? { scale: 0.98 } : {}}
        transition={{ duration: 0.1 }}
        {...props}
      >
        <AnimatePresence mode="wait">
          {buttonContent}
        </AnimatePresence>
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
