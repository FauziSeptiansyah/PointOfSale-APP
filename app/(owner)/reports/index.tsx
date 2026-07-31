import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Card } from '@/src/shared/components/ui/Card';
import { FileText, Download, Calendar } from 'lucide-react-native';

export default function ReportsScreen() {
  const reportTypes = [
    "Laporan Laba Rugi",
    "Laporan Penjualan Produk",
    "Laporan Pajak & Diskon",
    "Laporan Shift Kasir"
  ];

  return (
    <AppContainer>
      <View className="pt-6">
        <Text className="text-2xl font-black text-gray-900 mb-2">Laporan Bisnis</Text>
        <Text className="text-gray-400 mb-8 font-medium">Ekspor data untuk keperluan audit.</Text>

        <View className="flex-row gap-4 mb-8">
          <TouchableOpacity className="flex-1 bg-white border border-gray-100 p-4 rounded-2xl flex-row items-center justify-center">
            <Calendar size={18} color="#4b5563" />
            <Text className="ml-2 font-bold text-gray-700">Mei 2026</Text>
          </TouchableOpacity>
        </View>

        {reportTypes.map((item, index) => (
          <Card key={index} className="mb-4 p-5 flex-row items-center justify-between border-0 shadow-sm">
            <View className="flex-row items-center">
              <View className="bg-blue-50 p-3 rounded-2xl">
                <FileText size={20} color="#2563eb" />
              </View>
              <Text className="ml-4 font-bold text-gray-800">{item}</Text>
            </View>
            <TouchableOpacity className="bg-gray-900 px-4 py-2 rounded-xl">
              <Download size={16} color="white" />
            </TouchableOpacity>
          </Card>
        ))}
      </View>
    </AppContainer>
  );
}