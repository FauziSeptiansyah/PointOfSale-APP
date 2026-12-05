import React from 'react';
import { View, Text } from 'react-native';
import { BarChart as RNBarChart } from 'react-native-gifted-charts';

export const BarChart = ({ data, title }: { data: any[], title: string }) => {
  return (
    <View className="bg-white p-6 rounded-[32px] border border-gray-50 shadow-sm">
      <Text className="text-gray-900 font-bold text-lg mb-6">{title}</Text>
      
      <RNBarChart
        data={data}
        barWidth={22}
        noOfSections={3}
        barBorderRadius={8}
        frontColor="#3b82f6"
        gradientColor="#60a5fa"
        showGradient
        yAxisThickness={0}
        xAxisThickness={0}
        hideRules
        yAxisTextStyle={{ color: '#9ca3af', fontSize: 10 }}
        xAxisLabelTextStyle={{ color: '#6b7280', fontSize: 10 }}
      />
    </View>
  );
};