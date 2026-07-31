import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import { LayoutDashboard, ShoppingCart, ClipboardList, User } from 'lucide-react-native';
import { cn } from '@/src/shared/utils/cn';

const NAV_ITEMS = [
  { label: 'Home', icon: LayoutDashboard, path: '/(cashier)/dashboard' },
  { label: 'POS', icon: ShoppingCart, path: '/(cashier)/pos' },
  { label: 'Orders', icon: ClipboardList, path: '/(cashier)/orders' },
  { label: 'Profile', icon: User, path: '/(cashier)/profile' },
];

export const BottomNavbar = () => {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <View className="absolute bottom-8 left-6 right-6 h-20 bg-gray-900 rounded-[32px] flex-row items-center justify-around px-4 shadow-2xl shadow-black/20">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname.includes(item.path);
        const Icon = item.icon;

        return (
          <TouchableOpacity
            key={item.path}
            onPress={() => router.push(item.path)}
            activeOpacity={0.7}
            className="items-center justify-center"
          >
            <View className={cn(
              "p-3 rounded-2xl transition-all duration-300",
              isActive ? "bg-blue-600 scale-110" : "bg-transparent"
            )}>
              <Icon 
                size={24} 
                color={isActive ? "white" : "#9CA3AF"} 
                strokeWidth={isActive ? 2.5 : 2}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};