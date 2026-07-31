import React from 'react';
import { View, Text } from 'react-native';
import { AlertCircle, RefreshCw } from 'lucide-react-native';
import { Button } from '../ui/Button';
import { cn } from '@/src/shared/utils/cn';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState = ({ 
  title = "Terjadi Kesalahan", 
  message = "Gagal memuat data. Periksa koneksi internetmu atau coba beberapa saat lagi.",
  onRetry,
  className 
}: ErrorStateProps) => {
  return (
    <View className={cn("flex-1 items-center justify-center p-8 bg-white", className)}>
      <View className="w-20 h-20 bg-red-50 rounded-full items-center justify-center mb-6">
        <AlertCircle size={40} color="#ef4444" strokeWidth={1.5} />
      </View>
      <Text className="text-xl font-bold text-gray-900 text-center mb-2">{title}</Text>
      <Text className="text-sm text-gray-500 text-center leading-5 mb-8">
        {message}
      </Text>
      {onRetry && (
        <Button 
          label="Coba Lagi" 
          variant="secondary" 
          leftIcon={RefreshCw} 
          onPress={onRetry}
          className="px-8"
        />
      )}
    </View>
  );
};