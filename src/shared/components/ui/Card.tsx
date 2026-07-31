import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '@/src/shared/utils/cn';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export const Card = ({ children, className, ...props }: CardProps) => {
  return (
    <View
      className={cn('rounded-3xl bg-white p-5 shadow-lg shadow-gray-200', className)}
      style={{ elevation: 4 }}
      {...props}
    >
      {children}
    </View>
  );
};