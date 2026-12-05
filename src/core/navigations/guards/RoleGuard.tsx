import React from 'react';
import { Redirect } from 'expo-router';

import { useAppSelector } from '@/src/lib/redux';
import { Loader } from '@/src/shared/components/ui/Loader';
import { LOGIN_ROUTE } from '@/src/core/config/routes';
import type { Role } from '@/src/core/types/auth.types';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: Role[];
}

export const RoleGuard = ({ children, allowedRoles }: RoleGuardProps) => {
  const { user, isAuthenticated, loading } = useAppSelector((state) => state.auth);

  // 1. Kalau masih loading (lagi rehydrate state), kasih spinner
  if (loading) return <Loader />;

  // 2. Kalau gak login, tendang ke login screen
  if (!isAuthenticated || !user) {
    return <Redirect href={LOGIN_ROUTE} />;
  }

  // 3. Kalau login tapi role-nya gak sesuai (misal Kasir mau buka folder Admin)
  if (!allowedRoles.includes(user.role)) {
    return <Redirect href="/+not-found" />;
  }

  // 4. Kalau semua aman, baru tampilin halamannya
  return <>{children}</>;
};