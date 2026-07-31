import React from 'react';
import { View, Text } from 'react-native';
import { WifiOff } from 'lucide-react-native';
import { Badge } from '../ui/Badge';

export const OfflineState = () => {
  return (
    <View className="flex-1 items-center justify-center p-8 bg-gray-50">
      <WifiOff size={48} color="#6b7280" strokeWidth={1.5} />
      <Text className="text-lg font-bold text-gray-900 mt-4">Koneksi Terputus</Text>
      <Text className="text-sm text-gray-500 text-center mt-2 mb-6">
        Kamu sedang dalam mode offline. Tenang, data transaksi akan disinkronkan otomatis saat internet kembali.
      </Text>
      <Badge label="Mode Offline Aktif" variant="secondary" />
    </View>
  );
};