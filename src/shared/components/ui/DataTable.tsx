import React from 'react';
import { FlashList } from '@shopify/flash-list';
import { View, Text } from 'react-native';
import { cn } from '@/src/shared/utils/cn';

interface DataTableProps<T> {
  data: T[];
  columns: {
    header: string;
    key: keyof T;
    render?: (item: T) => React.ReactNode;
    className?: string;
  }[];
  estimatedItemSize?: number;
}

export const DataTable = <T extends object>({ data, columns, estimatedItemSize = 50 }: DataTableProps<T>) => {
  return (
    <View className="flex-1 overflow-hidden rounded-2xl border border-gray-100 bg-white">
      {/* Header */}
      <View className="flex-row bg-gray-50 border-b border-gray-100 p-4">
        {columns.map((col, idx) => (
          <Text key={idx} className={cn('flex-1 font-bold text-gray-500', col.className)}>
            {col.header}
          </Text>
        ))}
      </View>
      
      {/* Rows */}
      <FlashList
        data={data}
        estimatedItemSize={estimatedItemSize}
        renderItem={({ item }) => (
          <View className="flex-row border-b border-gray-50 p-4 items-center">
            {columns.map((col, idx) => (
              <View key={idx} className="flex-1">
                {col.render ? (
                  col.render(item)
                ) : (
                  <Text className="text-gray-700 font-medium">{String(item[col.key])}</Text>
                )}
              </View>
            ))}
          </View>
        )}
      />
    </View>
  );
};