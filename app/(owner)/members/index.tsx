import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Card } from '@/src/shared/components/ui/Card';
import { Avatar } from '@/src/shared/components/ui/Avatar';
import { SearchInput } from '@/src/shared/components/ui/SearchInput';
import { Crown } from 'lucide-react-native';

export default function MemberManagement() {
  return (
    <AppContainer>
      <ScrollView className="pt-6" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-black text-gray-900 mb-6">Pelanggan Setia</Text>
        <SearchInput placeholder="Cari nama member atau no. telp..." className="mb-6" />

        {[1, 2, 3].map((i) => (
          <Card key={i} className="mb-4 p-4 flex-row items-center">
            <Avatar 
              size={50} 
              source={{ uri: `https://i.pravatar.cc/150?u=${i}` }} 
            />
            <View className="flex-1 ml-4">
              <View className="flex-row items-center">
                <Text className="font-bold text-gray-900 text-lg">Alex Chandra</Text>
                <View className="ml-2 bg-yellow-100 p-1 rounded-full">
                  <Crown size={12} color="#ca8a04" />
                </View>
              </View>
              <Text className="text-gray-400 text-xs">Total Transaksi: Rp 12.500.000</Text>
            </View>
            <View className="items-end">
              <Text className="text-blue-600 font-black text-sm">2.450</Text>
              <Text className="text-gray-300 text-[10px] font-bold uppercase">Poin</Text>
            </View>
          </Card>
        ))}
      </ScrollView>
    </AppContainer>
  );
}