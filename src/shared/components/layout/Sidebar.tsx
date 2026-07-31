import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { 
  LayoutDashboard, ShoppingCart, Package, Users, 
  Settings, LogOut, ChevronRight 
} from 'lucide-react-native';
import { usePathname, useRouter } from 'expo-router';
import { cn } from '@/src/shared/utils/cn';

const MENU_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/(owner)/dashboard' },
  { label: 'Inventory', icon: Package, path: '/(owner)/inventory' },
  { label: 'Members', icon: Users, path: '/(owner)/members' },
  { label: 'Settings', icon: Settings, path: '/(owner)/settings' },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <View className="w-72 h-full bg-white border-r border-gray-100 p-6 flex-col">
      {/* Brand Logo */}
      <View className="flex-row items-center mb-10 px-2">
        <View className="w-10 h-10 bg-blue-600 rounded-xl items-center justify-center mr-3">
          <Text className="text-white font-bold text-xl">P</Text>
        </View>
        <Text className="text-xl font-bold text-gray-900 tracking-tighter">POS-PRO</Text>
      </View>

      {/* Navigation Menu */}
      <View className="flex-1 space-y-2">
        {MENU_ITEMS.map((item) => {
          const isActive = pathname.includes(item.path);
          const Icon = item.icon;

          return (
            <TouchableOpacity
              key={item.path}
              onPress={() => router.push(item.path)}
              className={cn(
                "flex-row items-center justify-between p-4 rounded-2xl transition-all",
                isActive ? "bg-blue-50" : "bg-transparent"
              )}
            >
              <View className="flex-row items-center">
                <Icon size={22} color={isActive ? "#2563eb" : "#6b7280"} />
                <Text className={cn(
                  "ml-4 font-semibold",
                  isActive ? "text-blue-600" : "text-gray-500"
                )}>
                  {item.label}
                </Text>
              </View>
              {isActive && <View className="w-1.5 h-6 bg-blue-600 rounded-full" />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Profile & Logout Section */}
      <View className="pt-6 border-t border-gray-100">
        <TouchableOpacity className="flex-row items-center p-2 mb-4 bg-gray-50 rounded-2xl">
          <View className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center">
            <Text className="text-blue-700 font-bold">JD</Text>
          </View>
          <View className="ml-3 flex-1">
            <Text className="font-bold text-gray-900" numberOfLines={1}>John Doe</Text>
            <Text className="text-xs text-gray-500">Manager</Text>
          </View>
          <ChevronRight size={16} color="#9ca3af" />
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center p-4 rounded-2xl">
          <LogOut size={22} color="#ef4444" />
          <Text className="ml-4 font-semibold text-red-500">Keluar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};