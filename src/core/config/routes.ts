import type { Role } from '@/src/core/types/auth.types';

export const LOGIN_ROUTE = '/(auth)/login' as const;

export const ROLE_DASHBOARD_ROUTE: Record<Role, string> = {
  admin: '/(admin)/dashboard',
  owner: '/(owner)/dashboard',
  cashier: '/(cashier)/dashboard',
};
