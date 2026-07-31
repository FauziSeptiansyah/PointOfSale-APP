import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Card } from '@/src/shared/components/ui/Card';
import { Store, TrendingUp } from 'lucide-react-native';

export default function OwnerOutlets() {
  return (
    <AppContainer>
      <ScrollView className="pt-6" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-black text-gray-900 mb-6">Performa Outlet</Text>

        {[1, 2].map((i) => (
          <Card key={i} className="mb-6 p-0 overflow-hidden border-0 bg-white">
            <View className="p-5 flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View className="bg-gray-100 p-3 rounded-2xl">
                  <Store size={22} color="#1f2937" />
                </View>
                <View className="ml-4">
                  <Text className="font-black text-gray-900 text-lg">Outlet {i === 1 ? 'Pusat' : 'Cabang Bali'}</Text>
                  <Text className="text-gray-400 text-xs">8 Staff Aktif</Text>
                </View>
              </View>
              <View className="bg-green-100 px-3 py-1 rounded-full">
                <Text className="text-green-700 font-black text-[10px]">STABIL</Text>
              </View>
            </View>
            
            <View className="bg-gray-50 p-5 flex-row">
              <View className="flex-1">
                <Text className="text-gray-400 text-[10px] font-bold uppercase">Omzet Hari Ini</Text>
                <Text className="text-gray-900 font-black text-lg">Rp 12.450.000</Text>
              </View>
              <View className="w-[1px] bg-gray-200 mx-4" />
              <View className="flex-1">
                <Text className="text-gray-400 text-[10px] font-bold uppercase">Target</Text>
                <Text className="text-blue-600 font-black text-lg">85%</Text>
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </AppContainer>
  );
}