import React from 'react';
import { View, Text } from 'react-native';
import { cn } from '@/src/shared/utils/cn';

interface BadgeProps {
  label: string;
  variant?: 'success' | 'warning' | 'error' | 'info';
  className?: string;
}

export const Badge = ({ label, variant = 'info', className }: BadgeProps) => {
  const styles = {
    success: 'bg-green-100 text-green-700 border-green-200',
    warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    error: 'bg-red-100 text-red-700 border-red-200',
    info: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  return (
    <View className={cn('rounded-full border px-3 py-1', styles[variant].split(' ')[0], className)}>
      <Text className={cn('text-xs font-bold uppercase', styles[variant].split(' ').slice(1).join(' '))}>
        {label}
      </Text>
    </View>
  );
};