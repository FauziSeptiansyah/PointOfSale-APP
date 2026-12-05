import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
  LayoutDashboard, ShoppingCart, Package, Users,
  Settings, LogOut, ChevronRight, Store, ScrollText, UserCircle,
  BarChart2, FileText, Bell, ClipboardList, LayoutGrid, ScanLine, Repeat,
} from 'lucide-react-native';
import { usePathname, useRouter } from 'expo-router';
import { cn } from '@/src/shared/utils/cn';
import { useAppDispatch, useAppSelector } from '@/src/lib/redux';
import { logoutThunk } from '@/src/core/store/slices/auth.slice';
import { LOGIN_ROUTE } from '@/src/core/config/routes';
import type { Role } from '@/src/core/types/auth.types';

const MENU_ITEMS_BY_ROLE: Record<Role, { label: string; icon: any; path: string }[]> = {
  admin: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/(admin)/dashboard' },
    { label: 'Outlet', icon: Store, path: '/(admin)/outlets' },
    { label: 'User', icon: Users, path: '/(admin)/users' },
    { label: 'Logs', icon: ScrollText, path: '/(admin)/logs' },
    { label: 'Setting', icon: Settings, path: '/(admin)/settings' },
    { label: 'Profile', icon: UserCircle, path: '/(admin)/profile' },
  ],
  owner: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/(owner)/dashboard' },
    { label: 'Analitik', icon: BarChart2, path: '/(owner)/analytics' },
    { label: 'Inventori', icon: Package, path: '/(owner)/inventory' },
    { label: 'Member', icon: Users, path: '/(owner)/members' },
    { label: 'Retensi', icon: Repeat, path: '/(owner)/retention' },
    { label: 'Laporan', icon: FileText, path: '/(owner)/reports' },
    { label: 'Outlet', icon: Store, path: '/(owner)/outlets' },
    { label: 'Notifikasi', icon: Bell, path: '/(owner)/notifications' },
  ],
  cashier: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/(cashier)/dashboard' },
    { label: 'POS', icon: ShoppingCart, path: '/(cashier)/pos' },
    { label: 'Orders', icon: ClipboardList, path: '/(cashier)/orders' },
    { label: 'Tables', icon: LayoutGrid, path: '/(cashier)/tables' },
    { label: 'Scanner', icon: ScanLine, path: '/(cashier)/scanner' },
  ],
};

const ROLE_LABEL: Record<Role, string> = {
  admin: 'Administrator',
  owner: 'Business Owner',
  cashier: 'Kasir',
};

interface SidebarProps {
  role: Role;
}

export const Sidebar = ({ role }: SidebarProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const menuItems = MENU_ITEMS_BY_ROLE[role];

  const handleLogout = async () => {
    await dispatch(logoutThunk());
    router.replace(LOGIN_ROUTE);
  };

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '?';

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
        {menuItems.map((item) => {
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
        <TouchableOpacity
          className="flex-row items-center p-2 mb-4 bg-gray-50 rounded-2xl"
          onPress={() => router.push(`/(${role})/profile` as any)}
        >
          <View className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center">
            <Text className="text-blue-700 font-bold">{initials}</Text>
          </View>
          <View className="ml-3 flex-1">
            <Text className="font-bold text-gray-900" numberOfLines={1}>
              {user?.name ?? 'Pengguna'}
            </Text>
            <Text className="text-xs text-gray-500">{ROLE_LABEL[role]}</Text>
          </View>
          <ChevronRight size={16} color="#9ca3af" />
        </TouchableOpacity>

        <TouchableOpacity className="flex-row items-center p-4 rounded-2xl" onPress={handleLogout}>
          <LogOut size={22} color="#ef4444" />
          <Text className="ml-4 font-semibold text-red-500">Keluar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};