import React, { useEffect } from 'react';

import { useAppDispatch } from '@/src/lib/redux';
import { restoreSessionThunk } from '@/src/core/store/slices/auth.slice';

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(restoreSessionThunk());
  }, [dispatch]);

  return <>{children}</>;
}
