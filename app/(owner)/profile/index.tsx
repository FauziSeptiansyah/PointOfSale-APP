import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Avatar } from '@/src/shared/components/ui/Avatar';
import { Card } from '@/src/shared/components/ui/Card';
import { Button } from '@/src/shared/components/ui/Button';
import { Settings, CreditCard, LogOut, HelpCircle } from 'lucide-react-native';

export default function OwnerProfile() {
  return (
    <AppContainer>
      <ScrollView className="pt-8">
        <View className="items-center mb-8">
          <Avatar 
            size={100} 
            source={{ uri: 'https://ui-avatars.com/api/?name=Owner+POS&background=000&color=fff' }} 
            className="border-2 border-gray-100"
          />
          <Text className="text-2xl font-black text-gray-900 mt-4">Mr. Jhon Doe</Text>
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
          className="mx-4 border-gray-100 text-gray-900"
        />
      </ScrollView>
    </AppContainer>
  );
}

const MenuRow = ({ icon: Icon, label, isLast }: any) => (
  <TouchableOpacity className={`p-5 flex-row items-center ${!isLast ? 'border-b border-gray-50' : ''}`}>
    <Icon size={20} color="#6b7280" />
    <Text className="ml-4 flex-1 font-bold text-gray-700">{label}</Text>
  </TouchableOpacity>
);