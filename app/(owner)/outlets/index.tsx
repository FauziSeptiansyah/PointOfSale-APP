import React, { useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Card } from '@/src/shared/components/ui/Card';
import { Store, TrendingUp, TrendingDown, Trophy } from 'lucide-react-native';

interface Outlet {
  name: string;
  staff: number;
  revenueToday: number;
  revenueLastWeek: number;
  target: number;
}

const OUTLETS: Outlet[] = [
  { name: 'Outlet Depok', staff: 8, revenueToday: 12450000, revenueLastWeek: 10800000, target: 85 },
  { name: 'Outlet Margonda', staff: 6, revenueToday: 9200000, revenueLastWeek: 8700000, target: 78 },
  { name: 'Outlet Sawangan', staff: 4, revenueToday: 5100000, revenueLastWeek: 5600000, target: 52 },
];

export default function OwnerOutlets() {
  const ranked = useMemo(
    () =>
      [...OUTLETS]
        .map((o) => ({
          ...o,
          growth: ((o.revenueToday - o.revenueLastWeek) / o.revenueLastWeek) * 100,
        }))
        .sort((a, b) => b.revenueToday - a.revenueToday),
    []
  );

  return (
    <AppContainer>
      <ScrollView className="pt-6" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-black text-gray-900 mb-1">Performa Outlet</Text>
        <Text className="text-sm text-gray-400 mb-6">Ranking berdasarkan omzet hari ini</Text>

        {ranked.map((outlet, index) => {
          const isUp = outlet.growth >= 0;
          return (
            <Card key={outlet.name} className="mb-6 p-0 overflow-hidden border-0 bg-white">
              <View className="p-5 flex-row items-center justify-between">
                <View className="flex-row items-center flex-1">
                  <View
                    className={`p-3 rounded-2xl ${index === 0 ? 'bg-amber-100' : 'bg-gray-100'}`}
                  >
                    {index === 0 ? (
                      <Trophy size={22} color="#b45309" />
                    ) : (
                      <Store size={22} color="#1f2937" />
                    )}
                  </View>
                  <View className="ml-4 flex-1">
                    <View className="flex-row items-center">
                      <Text className="font-black text-gray-900 text-lg">#{index + 1}</Text>
                      <Text className="font-black text-gray-900 text-lg ml-1.5" numberOfLines={1}>
                        {outlet.name}
                      </Text>
                    </View>
                    <Text className="text-gray-400 text-xs">{outlet.staff} Staff Aktif</Text>
                  </View>
                </View>
                <View
                  className={`flex-row items-center gap-1 px-2.5 py-1 rounded-full ${
                    isUp ? 'bg-green-100' : 'bg-red-100'
                  }`}
                >
                  {isUp ? (
                    <TrendingUp size={11} color="#15803d" />
                  ) : (
                    <TrendingDown size={11} color="#b91c1c" />
                  )}
                  <Text
                    className={`font-black text-[10px] ${isUp ? 'text-green-700' : 'text-red-700'}`}
                  >
                    {isUp ? '+' : ''}
                    {outlet.growth.toFixed(1)}%
                  </Text>
                </View>
              </View>

              <View className="bg-gray-50 p-5 flex-row">
                <View className="flex-1">
                  <Text className="text-gray-400 text-[10px] font-bold uppercase">Omzet Hari Ini</Text>
                  <Text className="text-gray-900 font-black text-lg">
                    Rp {outlet.revenueToday.toLocaleString('id-ID')}
                  </Text>
                </View>
                <View className="w-[1px] bg-gray-200 mx-4" />
                <View className="flex-1">
                  <Text className="text-gray-400 text-[10px] font-bold uppercase">Target</Text>
                  <Text className="text-blue-600 font-black text-lg">{outlet.target}%</Text>
                </View>
              </View>
            </Card>
          );
        })}
      </ScrollView>
    </AppContainer>
  );
}
