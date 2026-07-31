import React from 'react';
import { View, Text } from 'react-native';
import { LineChart as RNAreaChart } from 'react-native-gifted-charts';

export const AreaChart = ({ data, title }: { data: any[], title: string }) => {
  return (
    <View className="bg-white p-6 rounded-[32px] border border-gray-50 shadow-sm">
      <Text className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">{title}</Text>
      <Text className="text-2xl font-bold text-gray-900 mb-6">Rp 12.500.000</Text>
      
      <RNAreaChart
        areaChart
        data={data}
        height={100}
        hideDataPoints
        spacing={40}
        color="#10b981" // Hijau sukses
        thickness={2}
        startFillColor="rgba(16, 185, 129, 0.3)"
        endFillColor="rgba(16, 185, 129, 0.01)"
        hideRules
        hideYAxisText
        yAxisThickness={0}
        xAxisThickness={0}
      />
    </View>
  );
};