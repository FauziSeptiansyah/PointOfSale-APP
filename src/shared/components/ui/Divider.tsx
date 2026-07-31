import React from 'react';
import { View, Text } from 'react-native';
import { cn } from '@/src/shared/utils/cn';

interface DividerProps {
  label?: string;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const Divider = ({ label, className, orientation = 'horizontal' }: DividerProps) => {
  if (orientation === 'vertical') {
    return <View className={cn('h-full w-[1px] bg-gray-200 mx-2', className)} />;
  }

  return (
    <View className={cn('flex-row items-center my-4', className)}>
      <View className="flex-1 h-[1px] bg-gray-200" />
      {label && (
        <Text className="mx-3 text-xs font-medium text-gray-400 uppercase tracking-widest">
          {label}
        </Text>
      )}
      {label && <View className="flex-1 h-[1px] bg-gray-200" />}
    </View>
  );
};