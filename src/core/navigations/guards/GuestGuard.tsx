import React from 'react';
import { Redirect } from 'expo-router';

import { useAppSelector } from '@/src/lib/redux';
import { Loader } from '@/src/shared/components/ui/Loader';
import { ROLE_DASHBOARD_ROUTE } from '@/src/core/config/routes';

interface GuestGuardProps {
  children: React.ReactNode;
}

export const GuestGuard = ({ children }: GuestGuardProps) => {
  const { user, isAuthenticated, loading } = useAppSelector((state) => state.auth);

  if (loading) return <Loader />;

  if (isAuthenticated && user) {
    return <Redirect href={ROLE_DASHBOARD_ROUTE[user.role] as any} />;
  }

  return <>{children}</>;
};
