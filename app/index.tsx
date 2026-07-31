import { Redirect } from 'expo-router';

export default function AppEntry() {
  // Manual ganti di sini buat testing doang
  const isLoggedIn = false; 

  if (!isLoggedIn) {
    // Kalau false, dia bakal lempar ke Login
    return <Redirect href="/(auth)/login" />;
  }

  // Kalau nanti lu ganti ke true, dia bakal lempar ke dashboard
  return <Redirect href="/(cashier)/dashboard" />;
}