import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Store, CreditCard, ShieldCheck, HelpCircle, LogOut } from 'lucide-react-native';
import { Divider } from '../ui/Divider';
import { cn } from '@/src/shared/utils/cn';

interface DrawerMenuProps {
  onLogout?: () => void;
  currentOutlet?: string;
}

export const DrawerMenu = ({ 
  onLogout, 
  currentOutlet = "Cabang Utama Sudirman" 
}: DrawerMenuProps) => {
  return (
    <View className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false} className="px-2">
        
        {/* Info Outlet Aktif */}
        <View className="bg-gray-50 p-5 rounded-[24px] mb-6 border border-gray-100">
          <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-2">Outlet Aktif</Text>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="w-8 h-8 bg-blue-100 rounded-lg items-center justify-center">
                <Store size={18} color="#2563eb" />
              </View>
              <Text className="text-gray-900 font-bold ml-3 text-base">{currentOutlet}</Text>
            </View>
            <TouchableOpacity>
              <Text className="text-blue-600 text-xs font-semibold">Ganti</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* List Menu */}
        <View className="space-y-1">
          <DrawerItem icon={CreditCard} label="Metode Pembayaran" />
          <DrawerItem icon={ShieldCheck} label="Keamanan & PIN" />
          <DrawerItem icon={HelpCircle} label="Pusat Bantuan" />
        </View>

        <Divider className="my-6" />

        {/* Logout */}
        <TouchableOpacity 
          onPress={onLogout}
          className="flex-row items-center p-4 rounded-2xl bg-red-50"
        >
          <LogOut size={22} color="#ef4444" />
          <Text className="ml-4 font-bold text-red-600">Keluar dari Akun</Text>
        </TouchableOpacity>

        <View className="mt-8 items-center">
          <Text className="text-gray-300 text-[10px] font-medium uppercase tracking-tighter">
            POS-PRO v2.4.0 • Enterprise Edition
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

// Sub-komponen internal untuk item list
const DrawerItem = ({ icon: Icon, label }: { icon: any, label: string }) => (
  <TouchableOpacity className="flex-row items-center p-4 rounded-2xl active:bg-gray-50">
    <View className="w-10 h-10 items-center justify-center rounded-xl bg-gray-50">
      <Icon size={22} color="#4b5563" />
    </View>
    <Text className="ml-4 font-semibold text-gray-700">{label}</Text>
  </TouchableOpacity>
);