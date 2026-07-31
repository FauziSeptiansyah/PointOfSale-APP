import React from 'react';
import { View, Text } from 'react-native';
import { PieChart as RNPieChart } from 'react-native-gifted-charts';

export const PieChart = ({ data, title }: { data: any[], title: string }) => {
  const total = data.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <View className="bg-white p-6 rounded-[32px] border border-gray-50 items-center">
      <Text className="text-gray-900 font-bold text-lg mb-6 self-start">{title}</Text>
      
      <RNPieChart
        data={data}
        donut
        sectionAutoFocus
        radius={90}
        innerRadius={65}
        innerCircleColor={'white'}
        centerLabelComponent={() => (
          <View className="items-center">
            <Text className="text-2xl font-bold text-gray-900">{total}</Text>
            <Text className="text-[10px] text-gray-400 uppercase font-bold">Total</Text>
          </View>
        )}
      />

      {/* Legend */}
      <View className="flex-row flex-wrap justify-center mt-6 gap-4">
        {data.map((item, index) => (
          <View key={index} className="flex-row items-center">
            <View className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: item.color }} />
            <Text className="text-xs text-gray-500 font-medium">{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};