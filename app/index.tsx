import { Redirect } from 'expo-router';

import { useAppSelector } from '@/src/lib/redux';
import { Loader } from '@/src/shared/components/ui/Loader';
import { LOGIN_ROUTE, ROLE_DASHBOARD_ROUTE } from '@/src/core/config/routes';

export default function AppEntry() {
  const { user, isAuthenticated, loading } = useAppSelector((state) => state.auth);

  if (loading) return <Loader />;

  if (!isAuthenticated || !user) {
    return <Redirect href={LOGIN_ROUTE} />;
  }

  return <Redirect href={ROLE_DASHBOARD_ROUTE[user.role] as any} />;
}