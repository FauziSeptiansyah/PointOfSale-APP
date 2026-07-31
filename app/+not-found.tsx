import { Link, Stack } from 'expo-router';
import { View, Text } from 'react-native';
import { ErrorState } from '@/src/shared/components/feedbacks/ErrorState';
import { SearchX } from 'lucide-react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Halaman Tidak Ditemukan' }} />
      
      <View className="flex-1 bg-white items-center justify-center">
        <ErrorState 
          title="Halaman Hilang"
          message="Maaf, sepertinya halaman yang kamu cari sudah dipindahkan atau tidak pernah ada."
        />
        
        <Link href="/" className="mt-4 p-4">
          <Text className="text-blue-600 font-bold text-base">
            Kembali ke Beranda
          </Text>
        </Link>
      </View>
    </>
  );
}