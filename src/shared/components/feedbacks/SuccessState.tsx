import React from 'react';
import { View, Text } from 'react-native';
import { CheckCircle2 } from 'lucide-react-native';
import { Button } from '../ui/Button';
import { cn } from '@/src/shared/utils/cn';

interface SuccessStateProps {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const SuccessState = ({ 
  title = "Berhasil!", 
  message = "Transaksi telah selesai diproses dan struk telah dikirim.",
  actionLabel = "Lanjut Transaksi",
  onAction 
}: SuccessStateProps) => {
  return (
    <View className="flex-1 items-center justify-center p-8 bg-white">
      <View className="w-24 h-24 bg-green-50 rounded-full items-center justify-center mb-8">
        <CheckCircle2 size={56} color="#22c55e" strokeWidth={1.5} />
      </View>
      <Text className="text-2xl font-bold text-gray-900 text-center mb-2">{title}</Text>
      <Text className="text-sm text-gray-500 text-center leading-5 mb-10 max-w-[250px]">
        {message}
      </Text>
      {onAction && (
        <Button 
          label={actionLabel} 
          onPress={onAction}
          className="w-full py-4 rounded-2xl"
        />
      )}
    </View>
  );
};