import { Stack } from 'expo-router';

import { GuestGuard } from '@/src/core/navigations/guards/GuestGuard';

export default function AuthLayout() {
  return (
    <GuestGuard>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: '#FFFFFF' }
        }}
      >
        <Stack.Screen name="login/index" />
        <Stack.Screen name="forgot-password/index" />
        <Stack.Screen name="verify-otp/index" />
      </Stack>
    </GuestGuard>
  );
}