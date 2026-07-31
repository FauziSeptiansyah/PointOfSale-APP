import React from 'react';
import { View, Text } from 'react-native';
import { Image } from 'expo-image';
import { cn } from '@/src/shared/utils/cn';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar = ({ source, name, size = 'md', className }: AvatarProps) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  const textSizes = { sm: 'text-xs', md: 'text-base', lg: 'text-xl', xl: 'text-3xl' };

  // Ambil inisial nama jika source gambar kosong
  const initials = name?.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  return (
    <View className={cn('rounded-full overflow-hidden bg-gray-200 items-center justify-center border-2 border-white', sizes[size], className)}>
      {source ? (
        <Image source={{ uri: source }} className="w-full h-full" contentFit="cover" transition={300} />
      ) : (
        <Text className={cn('font-bold text-gray-500', textSizes[size])}>{initials || '?'}</Text>
      )}
    </View>
  );
};