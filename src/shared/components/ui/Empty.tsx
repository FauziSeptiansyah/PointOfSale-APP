import { View, Text } from 'react-native';
import { Inbox } from 'lucide-react-native';
export const Empty = ({ title = "Tidak ada data", description = "Coba ubah filter atau cari kata kunci lain." }) => (
  <View className="flex-1 justify-center items-center p-10 opacity-50">
    <Inbox size={64} color="#9ca3af" />
    <Text className="text-lg font-bold text-gray-900 mt-4">{title}</Text>
    <Text className="text-sm text-gray-500 text-center mt-1">{description}</Text>
  </View>
);