import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps } from 'react-native';
import * as Haptics from 'expo-haptics';
import { LucideIcon } from 'lucide-react-native';
import { cn } from '@/src/shared/utils/cn';

interface ButtonProps extends TouchableOpacityProps {
  label?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  className?: string;
  labelClassName?: string;
}

export const Button = ({
  label,
  variant = 'primary',
  size = 'md',
  isLoading,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  className,
  labelClassName,
  disabled,
  onPress,
  ...props
}: ButtonProps) => {
  const variants = {
    primary: 'bg-blue-600',
    secondary: 'bg-gray-200',
    outline: 'border border-gray-300 bg-transparent',
    ghost: 'bg-transparent',
    danger: 'bg-red-500',
  };

  const textColors = {
    primary: 'text-white',
    secondary: 'text-gray-900',
    outline: 'text-gray-900',
    ghost: 'text-blue-600',
    danger: 'text-white',
  };

  const sizes = {
    sm: 'px-3 py-2 rounded-lg',
    md: 'px-4 py-3 rounded-xl',
    lg: 'px-6 py-4 rounded-2xl',
  };

  const handlePress = (e: any) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (onPress) onPress(e);
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || isLoading}
      className={cn(
        'flex-row items-center justify-center',
        sizes[size],
        variants[variant],
        (disabled || isLoading) && 'opacity-50',
        className
      )}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'primary' ? 'white' : '#2563eb'} />
      ) : (
        <>
          {LeftIcon && <LeftIcon size={20} color={variant === 'primary' ? 'white' : '#1f2937'} className="mr-2" />}
          {label && (
            <Text className={cn('font-semibold text-base', textColors[variant], labelClassName)}>
              {label}
            </Text>
          )}
          {RightIcon && <RightIcon size={20} color={variant === 'primary' ? 'white' : '#1f2937'} className="ml-2" />}
        </>
      )}
    </TouchableOpacity>
  );
};