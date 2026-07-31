import React from 'react';
import { View, Text } from 'react-native';
import { Construction } from 'lucide-react-native';

export const MaintenanceState = () => {
  return (
    <View className="flex-1 items-center justify-center p-8 bg-blue-50/30">
      <View className="p-6 bg-white rounded-[40px] shadow-sm items-center">
        <Construction size={48} color="#2563eb" strokeWidth={1.5} />
        <Text className="text-xl font-bold text-gray-900 mt-6 text-center">Sistem Sedang Diupdate</Text>
        <Text className="text-sm text-gray-500 text-center mt-2 leading-5">
          Kami sedang meningkatkan performa untuk pelayanan yang lebih baik. Mohon tunggu sebentar ya.
        </Text>
      </View>
    </View>
  );
};