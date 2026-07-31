import React, { useState } from 'react';
import { View, TextInput, Text, TextInputProps, TouchableOpacity } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { cn } from '@/src/shared/utils/cn';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon; 
  onRightIconPress?: () => void;
  containerClassName?: string;
}

export const Input = ({ 
  label, 
  error, 
  leftIcon: LeftIcon, 
  rightIcon: RightIcon,
  onRightIconPress,
  containerClassName, 
  className, 
  ...props 
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className={cn('mb-4 w-full', containerClassName)}>
      {label && <Text className="mb-2 font-medium text-gray-700">{label}</Text>}
      <View
        className={cn(
          'flex-row items-center rounded-xl border bg-gray-50 px-4 py-3',
          isFocused ? 'border-blue-500 bg-white' : 'border-gray-200',
          error ? 'border-red-500' : ''
        )}
      >
        {LeftIcon && (
          <LeftIcon size={20} color={isFocused ? '#3b82f6' : '#9ca3af'} className="mr-3" />
        )}
        
        <TextInput
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={cn('flex-1 text-gray-900 h-10', className)}
          placeholderTextColor="#9ca3af"
          {...props}
        />

        {/* Gunakan TouchableOpacity biasa, JANGAN Link atau router di sini */}
        {RightIcon && (
          <TouchableOpacity onPress={onRightIconPress} className="p-1">
            <RightIcon size={20} color={isFocused ? '#3b82f6' : '#9ca3af'} />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text className="mt-1 text-xs text-red-500 font-medium">{error}</Text>}
    </View>
  );
};