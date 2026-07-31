import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { cn } from '@/src/shared/utils/cn';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination = ({ currentPage, totalPages, onPageChange, className }: PaginationProps) => {
  return (
    <View className={cn('flex-row items-center justify-between py-4 px-2', className)}>
      <Text className="text-sm text-gray-500 font-medium">
        Halaman <Text className="text-gray-900">{currentPage}</Text> dari <Text className="text-gray-900">{totalPages}</Text>
      </Text>

      <View className="flex-row gap-2">
        <TouchableOpacity
          onPress={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className={cn(
            'p-2 rounded-xl border border-gray-200 bg-white items-center justify-center',
            currentPage === 1 && 'opacity-30'
          )}
        >
          <ChevronLeft size={20} color="#1f2937" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className={cn(
            'p-2 rounded-xl border border-gray-200 bg-white items-center justify-center',
            currentPage === totalPages && 'opacity-30'
          )}
        >
          <ChevronRight size={20} color="#1f2937" />
        </TouchableOpacity>
      </View>
    </View>
  );
};