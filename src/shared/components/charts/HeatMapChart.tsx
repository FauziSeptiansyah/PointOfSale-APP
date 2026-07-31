import React from 'react';
import { View, Text } from 'react-native';

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export const HeatmapChart = ({ title }: { title: string }) => {
  // Mock data intensitas 0-4
  const data = Array.from({ length: 28 }, () => Math.floor(Math.random() * 5));

  const getColor = (level: number) => {
    const colors = ['#f3f4f6', '#dbeafe', '#93c5fd', '#3b82f6', '#1d4ed8'];
    return colors[level];
  };

  return (
    <View className="bg-white p-6 rounded-[32px] border border-gray-50">
      <Text className="text-gray-900 font-bold text-lg mb-6">{title}</Text>
      
      <View className="flex-row flex-wrap gap-2 justify-center">
        {data.map((level, i) => (
          <View 
            key={i} 
            className="w-8 h-8 rounded-lg" 
            style={{ backgroundColor: getColor(level) }} 
          />
        ))}
      </View>
      
      <View className="flex-row justify-between mt-4 px-2">
        <Text className="text-[10px] text-gray-400 font-bold">SEPI</Text>
        <Text className="text-[10px] text-gray-400 font-bold">RAMAI Sekali</Text>
      </View>
    </View>
  );
};