import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { AlertTriangle, Bell } from 'lucide-react-native';

export default function OwnerNotifications() {
  return (
    <AppContainer>
      <ScrollView className="pt-6">
        <Text className="text-2xl font-black text-gray-900 mb-6">Pemberitahuan</Text>

        {[1, 2].map((i) => (
          <View key={i} className="bg-white p-5 rounded-[24px] mb-4 flex-row border border-gray-50">
            <View className="bg-red-50 p-3 rounded-full mr-4 self-start">
              <AlertTriangle size={20} color="#ef4444" />
            </View>
            <View className="flex-1">
              <Text className="font-bold text-gray-900">Otorisasi Void Diperlukan</Text>
              <Text className="text-gray-500 text-sm mt-1">Kasir #2 meminta void untuk Transaksi #INV-9901.</Text>
              <Text className="text-[10px] text-gray-300 mt-2 font-bold uppercase">5 Menit yang lalu</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </AppContainer>
  );
}