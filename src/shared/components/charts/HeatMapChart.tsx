import React from 'react';
import { View, Text } from 'react-native';

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const COLORS = ['#f3f4f6', '#dbeafe', '#93c5fd', '#3b82f6', '#1d4ed8'];

interface HeatMapChartProps {
  title: string;
  /** intensitas 0-4 per [hari][jam] */
  data: number[][];
  hourLabels: string[];
}

export const HeatmapChart = ({ title, data, hourLabels }: HeatMapChartProps) => {
  const getColor = (level: number) => COLORS[Math.min(level, COLORS.length - 1)];

  return (
    <View className="bg-white p-6 rounded-[32px] border border-gray-50">
      <Text className="text-gray-900 font-bold text-lg mb-6">{title}</Text>

      <View className="flex-row">
        <View className="mr-2 justify-between" style={{ paddingVertical: 2 }}>
          {DAYS.map((day) => (
            <Text key={day} className="text-[9px] text-gray-400 font-bold" style={{ height: 22 }}>
              {day}
            </Text>
          ))}
        </View>

        <View className="flex-1">
          {data.map((row, dayIdx) => (
            <View key={dayIdx} className="flex-row gap-1 mb-1">
              {row.map((level, hourIdx) => (
                <View
                  key={hourIdx}
                  className="flex-1 rounded"
                  style={{ height: 18, backgroundColor: getColor(level) }}
                />
              ))}
            </View>
          ))}

          <View className="flex-row mt-2">
            {hourLabels.map((label) => (
              <Text key={label} className="flex-1 text-center text-[8px] text-gray-400 font-semibold">
                {label}
              </Text>
            ))}
          </View>
        </View>
      </View>

      <View className="flex-row justify-between mt-4 px-2">
        <Text className="text-[10px] text-gray-400 font-bold">SEPI</Text>
        <Text className="text-[10px] text-gray-400 font-bold">RAMAI SEKALI</Text>
      </View>
    </View>
  );
};
