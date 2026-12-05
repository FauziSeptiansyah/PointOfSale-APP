import React, { useState } from 'react';
import { ScrollView, View, Text, Pressable } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import {
  AlertTriangle,
  Cake,
  Repeat,
  Tag,
  Coins,
  Check,
  X,
} from 'lucide-react-native';

type NotifType = 'birthday' | 'comeback' | 'promo' | 'point_expiry';

interface AppNotification {
  id: number;
  type: NotifType;
  title: string;
  desc: string;
  time: string;
}

const NOTIF_CONFIG: Record<NotifType, { icon: any; bg: string; color: string }> = {
  birthday: { icon: Cake, bg: '#FCE7F3', color: '#DB2777' },
  comeback: { icon: Repeat, bg: '#DBEAFE', color: '#2563EB' },
  promo: { icon: Tag, bg: '#DCFCE7', color: '#16A34A' },
  point_expiry: { icon: Coins, bg: '#FEF3C7', color: '#B45309' },
};

const NOTIFICATIONS: AppNotification[] = [
  {
    id: 1,
    type: 'birthday',
    title: 'Ulang Tahun Member',
    desc: 'Dewi Lestari berulang tahun hari ini. Kirim voucher spesial?',
    time: '10 menit yang lalu',
  },
  {
    id: 2,
    type: 'comeback',
    title: 'Pengingat Customer Kembali',
    desc: '8 pelanggan tidak bertransaksi >30 hari. Kirim promo comeback.',
    time: '1 jam yang lalu',
  },
  {
    id: 3,
    type: 'promo',
    title: 'Promo Weekend Aktif',
    desc: 'Promo "Diskon 20% Kopi" berjalan sampai Minggu.',
    time: '3 jam yang lalu',
  },
  {
    id: 4,
    type: 'point_expiry',
    title: 'Poin Akan Hangus',
    desc: '12 member memiliki poin yang akan hangus dalam 7 hari.',
    time: 'Kemarin',
  },
];

interface ApprovalRequest {
  id: number;
  title: string;
  desc: string;
  time: string;
}

const INITIAL_REQUESTS: ApprovalRequest[] = [
  {
    id: 1,
    title: 'Otorisasi Void Diperlukan',
    desc: 'Kasir #2 meminta void untuk Transaksi #INV-9901.',
    time: '5 menit yang lalu',
  },
  {
    id: 2,
    title: 'Pengajuan Diskon Manual',
    desc: 'Kasir #1 mengajukan diskon 15% untuk Transaksi #INV-9887.',
    time: '22 menit yang lalu',
  },
];

export default function OwnerNotifications() {
  const [requests, setRequests] = useState(
    INITIAL_REQUESTS.map((r) => ({ ...r, status: 'pending' as 'pending' | 'approved' | 'rejected' }))
  );

  const respond = (id: number, status: 'approved' | 'rejected') => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <AppContainer>
      <ScrollView className="pt-6" contentContainerStyle={{ paddingBottom: 40 }}>
        <Text className="text-2xl font-black text-gray-900 mb-6">Pemberitahuan</Text>

        {/* Pengajuan cepat — approve/reject */}
        <Text className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
          Pengajuan Cepat
        </Text>
        {requests.map((req) => (
          <View
            key={req.id}
            className="bg-white p-5 rounded-[24px] mb-4 border border-gray-50"
          >
            <View className="flex-row">
              <View className="bg-red-50 p-3 rounded-full mr-4 self-start">
                <AlertTriangle size={20} color="#ef4444" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-gray-900">{req.title}</Text>
                <Text className="text-gray-500 text-sm mt-1">{req.desc}</Text>
                <Text className="text-[10px] text-gray-300 mt-2 font-bold uppercase">{req.time}</Text>
              </View>
            </View>

            {req.status === 'pending' ? (
              <View className="flex-row gap-2 mt-4">
                <Pressable
                  onPress={() => respond(req.id, 'rejected')}
                  className="flex-1 flex-row items-center justify-center gap-1.5 bg-gray-100 rounded-xl py-2.5"
                >
                  <X size={14} color="#4B5563" />
                  <Text className="text-xs font-bold text-gray-600">Tolak</Text>
                </Pressable>
                <Pressable
                  onPress={() => respond(req.id, 'approved')}
                  className="flex-1 flex-row items-center justify-center gap-1.5 bg-blue-600 rounded-xl py-2.5"
                >
                  <Check size={14} color="#fff" />
                  <Text className="text-xs font-bold text-white">Setujui</Text>
                </Pressable>
              </View>
            ) : (
              <View
                className={`mt-4 self-start px-3 py-1.5 rounded-full ${
                  req.status === 'approved' ? 'bg-green-100' : 'bg-gray-100'
                }`}
              >
                <Text
                  className={`text-[10px] font-black uppercase ${
                    req.status === 'approved' ? 'text-green-700' : 'text-gray-500'
                  }`}
                >
                  {req.status === 'approved' ? 'Disetujui' : 'Ditolak'}
                </Text>
              </View>
            )}
          </View>
        ))}

        {/* Notifikasi engagement */}
        <Text className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 mt-2">
          Engagement
        </Text>
        {NOTIFICATIONS.map((notif) => {
          const cfg = NOTIF_CONFIG[notif.type];
          const Icon = cfg.icon;
          return (
            <View
              key={notif.id}
              className="bg-white p-5 rounded-[24px] mb-4 flex-row border border-gray-50"
            >
              <View
                className="p-3 rounded-full mr-4 self-start"
                style={{ backgroundColor: cfg.bg }}
              >
                <Icon size={20} color={cfg.color} />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-gray-900">{notif.title}</Text>
                <Text className="text-gray-500 text-sm mt-1">{notif.desc}</Text>
                <Text className="text-[10px] text-gray-300 mt-2 font-bold uppercase">{notif.time}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </AppContainer>
  );
}
