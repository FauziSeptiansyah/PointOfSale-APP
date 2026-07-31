import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Card } from '@/src/shared/components/ui/Card';
import { LineChart } from '@/src/shared/components/charts/LineChart';
import { TrendingUp, Package, Users, DollarSign } from 'lucide-react-native';

export default function OwnerDashboard() {
  return (
    <AppContainer>
      <ScrollView showsVerticalScrollIndicator={false} className="pt-6 pb-20">
        <View className="mb-8">
          <Text className="text-gray-500 text-sm font-medium">Laporan Ringkas</Text>
          <Text className="text-3xl font-black text-gray-900">Halo, Boss! 🥂</Text>
        </View>

        {/* Highlight Card */}
        <Card className="bg-blue-600 p-6 mb-6 border-0 shadow-xl shadow-blue-100">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-blue-100 font-bold uppercase tracking-widest text-[10px]">Total Revenue (Bulan Ini)</Text>
            <TrendingUp color="white" size={20} />
          </View>
          <Text className="text-white text-3xl font-black">Rp 542.850.000</Text>
          <Text className="text-blue-200 text-xs mt-2 font-medium">+12% dibanding bulan lalu</Text>
        </Card>

        {/* Small Stats Grid */}
        <View className="flex-row gap-4 mb-8">
          <SmallStatCard icon={Package} label="Stok Menipis" value="12" color="text-red-500" />
          <SmallStatCard icon={Users} label="Member Baru" value="48" color="text-emerald-500" />
        </View>

        <LineChart title="Grafik Penjualan Mingguan" data={[]} className="mb-6" />
      </ScrollView>
    </AppContainer>
  );
}

const SmallStatCard = ({ icon: Icon, label, value, color }: any) => (
  <Card className="flex-1 p-4">
    <Icon size={18} className={color} />
    <Text className="text-gray-400 text-[10px] font-bold uppercase mt-2">{label}</Text>
    <Text className={`text-xl font-black text-gray-900 mt-0.5`}>{value}</Text>
  </Card>
);