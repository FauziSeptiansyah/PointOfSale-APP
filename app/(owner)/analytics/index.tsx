import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { PieChart } from '@/src/shared/components/charts/PieChart';
import { BarChart } from '@/src/shared/components/charts/BarChart';

export default function AnalyticsScreen() {
  return (
    <AppContainer>
      <ScrollView showsVerticalScrollIndicator={false} className="pt-6">
        <Text className="text-2xl font-black text-gray-900 mb-6">Analisa Performa</Text>

        <PieChart title="Kategori Terlaris" data={[]} />
        <View className="mt-6" />
        <BarChart title="Penjualan Per Cabang" data={[]} />
        
        <View className="h-20" />
      </ScrollView>
    </AppContainer>
  );
}