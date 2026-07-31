import React from 'react';
import { Redirect } from 'expo-router';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Loader } from '@/src/shared/components/ui/Loader';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: Array<'admin' | 'owner' | 'cashier'>;
}

export const RoleGuard = ({ children, allowedRoles }: RoleGuardProps) => {
  const { user, isAuthenticated, loading } = useSelector((state: RootState) => state.auth);

  // 1. Kalau masih loading (lagi rehydrate state), kasih spinner
  if (loading) return <Loader />;

  // 2. Kalau gak login, tendang ke login screen
  if (!isAuthenticated || !user) {
    return <Redirect href="/(auth)/login" />;
  }

  // 3. Kalau login tapi role-nya gak sesuai (misal Kasir mau buka folder Admin)
  if (!allowedRoles.includes(user.role)) {
    return <Redirect href="/+not-found" />;
  }

  // 4. Kalau semua aman, baru tampilin halamannya
  return <>{children}</>;
};