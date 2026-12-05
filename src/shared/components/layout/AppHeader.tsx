import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { cn } from '@/src/shared/utils/cn';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  rightElement?: React.ReactNode;
  className?: string;
}

export const AppHeader = ({ 
  title, 
  subtitle, 
  showBack = false, 
  rightElement, 
  className 
}: AppHeaderProps) => {
  const router = useRouter();

  return (
    <View className={cn("px-6 py-4 flex-row items-center justify-between bg-white/80 backdrop-blur-md", className)}>
      <View className="flex-row items-center flex-1">
        {showBack && (
          <TouchableOpacity 
            onPress={() => router.back()}
            className="mr-4 p-2 -ml-2 rounded-full bg-gray-100"
          >
            <ChevronLeft size={24} color="#111827" />
          </TouchableOpacity>
        )}
        <View>
          {title && <Text className="text-xl font-bold text-gray-900 tracking-tight">{title}</Text>}
          {subtitle && <Text className="text-xs text-gray-500 font-medium">{subtitle}</Text>}
        </View>
      </View>

      {rightElement && (
        <View className="ml-4">
          {rightElement}
        </View>
      )}
    </View>
  );
};