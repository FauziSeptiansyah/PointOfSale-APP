import React from 'react';
import { View, Text } from 'react-native';
import { SearchX } from 'lucide-react-native';
import { cn } from '@/src/shared/utils/cn';

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: any;
}

export const EmptyState = ({ 
  title = "Tidak Ada Data", 
  message = "Kami tidak menemukan apa yang kamu cari saat ini.",
  icon: Icon = SearchX
}: EmptyStateProps) => {
  return (
    <View className="flex-1 items-center justify-center p-10 opacity-60">
      <Icon size={64} color="#9ca3af" strokeWidth={1} />
      <Text className="text-lg font-bold text-gray-900 mt-6">{title}</Text>
      <Text className="text-sm text-gray-500 text-center mt-2 leading-5">
        {message}
      </Text>
    </View>
  );
};