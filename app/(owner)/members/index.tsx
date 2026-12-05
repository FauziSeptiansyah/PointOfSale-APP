import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Card } from '@/src/shared/components/ui/Card';
import { Avatar } from '@/src/shared/components/ui/Avatar';
import { SearchInput } from '@/src/shared/components/ui/SearchInput';
import { Crown, ChevronRight, Users } from 'lucide-react-native';

type Tier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum';

interface Member {
  id: number;
  name: string;
  totalSpend: number;
  points: number;
}

const MEMBERS: Member[] = [
  { id: 1, name: 'Alex Chandra', totalSpend: 12500000, points: 2450 },
  { id: 2, name: 'Dewi Lestari', totalSpend: 6200000, points: 1180 },
  { id: 3, name: 'Budi Santoso', totalSpend: 2350000, points: 640 },
  { id: 4, name: 'Citra Ayu', totalSpend: 980000, points: 210 },
  { id: 5, name: 'Farhan Hakim', totalSpend: 320000, points: 65 },
];

function getTier(totalSpend: number): Tier {
  if (totalSpend >= 10000000) return 'Platinum';
  if (totalSpend >= 5000000) return 'Gold';
  if (totalSpend >= 1000000) return 'Silver';
  return 'Bronze';
}

const TIER_STYLE: Record<Tier, { bg: string; text: string }> = {
  Platinum: { bg: '#EDE9FE', text: '#6D28D9' },
  Gold: { bg: '#FEF3C7', text: '#B45309' },
  Silver: { bg: '#F1F5F9', text: '#475569' },
  Bronze: { bg: '#FFEDD5', text: '#9A3412' },
};

export default function MemberManagement() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () => MEMBERS.filter((m) => m.name.toLowerCase().includes(search.toLowerCase())),
    [search]
  );

  return (
    <AppContainer>
      <ScrollView className="pt-6" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-black text-gray-900 mb-6">Pelanggan Setia</Text>

        <Pressable
          onPress={() => router.push('/(owner)/retention')}
          className="flex-row items-center bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-6"
        >
          <Users size={18} color="#2563eb" />
          <Text className="flex-1 ml-3 text-sm font-bold text-blue-600">
            Lihat Analitik Retensi (RFM, Churn, CLV)
          </Text>
          <ChevronRight size={16} color="#2563eb" />
        </Pressable>

        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Cari nama member atau no. telp..."
          className="mb-6"
        />

        {filtered.map((member) => {
          const tier = getTier(member.totalSpend);
          const style = TIER_STYLE[tier];
          return (
            <Card key={member.id} className="mb-4 p-4 flex-row items-center">
              <Avatar size={50} source={{ uri: `https://i.pravatar.cc/150?u=${member.id}` }} />
              <View className="flex-1 ml-4">
                <View className="flex-row items-center">
                  <Text className="font-bold text-gray-900 text-lg">{member.name}</Text>
                  <View className="ml-2 p-1 rounded-full" style={{ backgroundColor: style.bg }}>
                    <Crown size={12} color={style.text} />
                  </View>
                </View>
                <Text className="text-gray-400 text-xs">
                  Total Transaksi: Rp {member.totalSpend.toLocaleString('id-ID')}
                </Text>
                <View
                  className="self-start mt-1.5 px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: style.bg }}
                >
                  <Text className="text-[10px] font-black uppercase" style={{ color: style.text }}>
                    {tier}
                  </Text>
                </View>
              </View>
              <View className="items-end">
                <Text className="text-blue-600 font-black text-sm">
                  {member.points.toLocaleString('id-ID')}
                </Text>
                <Text className="text-gray-300 text-[10px] font-bold uppercase">Poin</Text>
              </View>
            </Card>
          );
        })}
      </ScrollView>
    </AppContainer>
  );
}
