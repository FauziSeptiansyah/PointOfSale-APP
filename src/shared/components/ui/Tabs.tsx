import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { cn } from '@/src/shared/utils/cn';

interface TabItem {
  key: string;
  label: string;
}

interface TabsProps {
  items: TabItem[];
  activeKey: string;
  onChange: (key: string) => void;
  className?: string;
}

export const Tabs = ({ items, activeKey, onChange, className }: TabsProps) => {
  return (
    <View className={cn('w-full', className)}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row border-b border-gray-100">
        {items.map((item) => {
          const isActive = activeKey === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              onPress={() => onChange(item.key)}
              className={cn('px-6 py-4 border-b-2 transition-all', isActive ? 'border-blue-600' : 'border-transparent')}
            >
              <Text className={cn('font-semibold text-sm', isActive ? 'text-blue-600' : 'text-gray-400')}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};