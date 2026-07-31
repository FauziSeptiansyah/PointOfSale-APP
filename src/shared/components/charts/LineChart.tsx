import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LineChart as RNLineChart } from 'react-native-gifted-charts';
import { cn } from '@/src/shared/utils/cn';

interface ChartData {
  value: number;
  label: string;
}

interface LineChartProps {
  data: ChartData[];
  title?: string;
  className?: string;
}

export const LineChart = ({ data, title, className }: LineChartProps) => {
  return (
    <View className={cn("bg-white p-6 rounded-[32px] shadow-sm border border-gray-50", className)}>
      {title && <Text className="text-gray-900 font-bold text-lg mb-6">{title}</Text>}
      
      <RNLineChart
        data={data}
        height={180}
        width={Dimensions.get('window').width - 120}
        initialSpacing={10}
        color="#2563eb"
        thickness={3}
        hideRules
        hideYAxisText
        yAxisThickness={0}
        xAxisThickness={0}
        curved // Membuat garis melengkung elegan
        areaChart // Memberikan efek shading di bawah garis
        startFillColor="rgba(37, 99, 235, 0.2)"
        endFillColor="rgba(37, 99, 235, 0.01)"
        pointerConfig={{
          pointerStripColor: '#2563eb',
          pointerLabelComponent: (items: any) => (
            <View className="bg-gray-900 px-3 py-1 rounded-full">
              <Text className="text-white text-xs font-bold">{items[0].value}</Text>
            </View>
          ),
        }}
      />
    </View>
  );
};