import React from 'react';
import { Redirect } from 'expo-router';

import { useAppSelector } from '@/src/lib/redux';
import { Loader } from '@/src/shared/components/ui/Loader';
import { LOGIN_ROUTE } from '@/src/core/config/routes';

interface AuthGuardProps {
  children: React.ReactNode;
}

export const AuthGuard = ({ children }: AuthGuardProps) => {
  const { isAuthenticated, loading } = useAppSelector((state) => state.auth);

  if (loading) return <Loader />;

  if (!isAuthenticated) {
    return <Redirect href={LOGIN_ROUTE} />;
  }

  return <>{children}</>;
};
