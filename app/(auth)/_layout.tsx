import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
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
  );
}