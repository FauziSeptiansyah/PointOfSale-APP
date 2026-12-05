import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Card } from '@/src/shared/components/ui/Card';
import { FileText, Calendar, Info } from 'lucide-react-native';

interface ReportSummary {
  title: string;
  value: string;
  period: string;
}

const REPORT_SUMMARIES: ReportSummary[] = [
  { title: 'Laporan Laba Rugi', value: 'Rp 18.400.000', period: 'Bulan ini' },
  { title: 'Laporan Penjualan Produk', value: '1.240 item terjual', period: 'Bulan ini' },
  { title: 'Laporan Pajak & Diskon', value: 'Rp 1.680.000', period: 'Bulan ini' },
  { title: 'Laporan Shift Kasir', value: '86 shift tercatat', period: 'Bulan ini' },
];

const PERIODS = ['Mei 2026', 'April 2026', 'Maret 2026'];

export default function ReportsScreen() {
  const [periodIndex, setPeriodIndex] = useState(0);

  return (
    <AppContainer>
      <View className="pt-6">
        <Text className="text-2xl font-black text-gray-900 mb-2">Laporan Bisnis</Text>
        <Text className="text-gray-400 mb-4 font-medium">Ringkasan laporan periode berjalan.</Text>

        <View className="flex-row items-center gap-2 bg-blue-50 border border-blue-100 rounded-2xl p-3 mb-6">
          <Info size={14} color="#2563eb" />
          <Text className="flex-1 text-xs font-semibold text-blue-600">
            Ekspor PDF/Excel lengkap tersedia di Admin Web Portal.
          </Text>
        </View>

        <View className="flex-row gap-4 mb-6">
          <TouchableOpacity
            onPress={() => setPeriodIndex((prev) => (prev + 1) % PERIODS.length)}
            className="flex-1 bg-white border border-gray-100 p-4 rounded-2xl flex-row items-center justify-center"
          >
            <Calendar size={18} color="#4b5563" />
            <Text className="ml-2 font-bold text-gray-700">{PERIODS[periodIndex]}</Text>
          </TouchableOpacity>
        </View>

        {REPORT_SUMMARIES.map((report) => (
          <Card key={report.title} className="mb-4 p-5 flex-row items-center justify-between border-0 shadow-sm">
            <View className="flex-row items-center flex-1">
              <View className="bg-blue-50 p-3 rounded-2xl">
                <FileText size={20} color="#2563eb" />
              </View>
              <View className="ml-4 flex-1">
                <Text className="font-bold text-gray-800">{report.title}</Text>
                <Text className="text-gray-900 font-black text-base mt-1">{report.value}</Text>
                <Text className="text-gray-400 text-[10px] font-bold uppercase mt-0.5">
                  {report.period}
                </Text>
              </View>
            </View>
          </Card>
        ))}
      </View>
    </AppContainer>
  );
}
