import React from 'react';
import { View, Text } from 'react-native';
import { Image } from 'expo-image';
import { cn } from '@/src/shared/utils/cn';

type AvatarPreset = 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  source?: string | { uri: string };
  name?: string;
  size?: AvatarPreset | number;
  className?: string;
}

export const Avatar = ({ source, name, size = 'md', className }: AvatarProps) => {
  const presetSizes: Record<AvatarPreset, string> = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  const presetTextSizes: Record<AvatarPreset, string> = {
    sm: 'text-xs',
    md: 'text-base',
    lg: 'text-xl',
    xl: 'text-3xl',
  };

  const isPreset = typeof size === 'string';
  const uri = typeof source === 'string' ? source : source?.uri;

  // Ambil inisial nama jika source gambar kosong
  const initials = name?.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  return (
    <View
      className={cn(
        'rounded-full overflow-hidden bg-gray-200 items-center justify-center border-2 border-white',
        isPreset && presetSizes[size],
        className
      )}
      style={!isPreset ? { width: size, height: size } : undefined}
    >
      {uri ? (
        <Image source={{ uri }} className="w-full h-full" contentFit="cover" transition={300} />
      ) : (
        <Text className={cn('font-bold text-gray-500', isPreset ? presetTextSizes[size] : 'text-base')}>
          {initials || '?'}
        </Text>
      )}
    </View>
  );
};