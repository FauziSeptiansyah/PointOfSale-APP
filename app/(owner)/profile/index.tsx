import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Avatar } from '@/src/shared/components/ui/Avatar';
import { Card } from '@/src/shared/components/ui/Card';
import { Button } from '@/src/shared/components/ui/Button';
import { Settings, CreditCard, LogOut, HelpCircle } from 'lucide-react-native';
import { useAppDispatch, useAppSelector } from '@/src/lib/redux';
import { logoutThunk } from '@/src/core/store/slices/auth.slice';
import { LOGIN_ROUTE } from '@/src/core/config/routes';

export default function OwnerProfile() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = async () => {
    await dispatch(logoutThunk());
    router.replace(LOGIN_ROUTE);
  };

  return (
    <AppContainer>
      <ScrollView className="pt-8">
        <View className="items-center mb-8">
          <Avatar
            size={100}
            source={{
              uri: `https://ui-avatars.com/api/?name=${encodeURIComponent(
                user?.name ?? "Pemilik Toko"
              )}&background=000&color=fff`,
            }}
            className="border-2 border-gray-100"
          />
          <Text className="text-2xl font-black text-gray-900 mt-4">
            {user?.name ?? "Pemilik Toko"}
          </Text>
          <Text className="text-sm text-gray-400 mt-1">{user?.email ?? "owner@possystem.app"}</Text>
          <View className="bg-gray-900 px-3 py-1 rounded-full mt-2">
            <Text className="text-white text-[10px] font-black uppercase tracking-widest">Business Owner</Text>
          </View>
        </View>

        <Card className="p-0 overflow-hidden mb-6">
          <MenuRow icon={Settings} label="Pengaturan Bisnis" />
          <MenuRow icon={CreditCard} label="Metode Pembayaran" />
          <MenuRow icon={HelpCircle} label="Pusat Bantuan" isLast />
        </Card>

        <Button
          label="Keluar Akun"
          variant="secondary"
          leftIcon={LogOut}
          onPress={handleLogout}
          className="mx-4 border-gray-100 text-gray-900"
        />
      </ScrollView>
    </AppContainer>
  );
}

const MenuRow = ({ icon: Icon, label, isLast }: any) => (
  <View className={`p-5 flex-row items-center ${!isLast ? 'border-b border-gray-50' : ''}`}>
    <Icon size={20} color="#6b7280" />
    <Text className="ml-4 flex-1 font-bold text-gray-700">{label}</Text>
  </View>
);