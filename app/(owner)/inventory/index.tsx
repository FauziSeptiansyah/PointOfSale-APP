import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Card } from '@/src/shared/components/ui/Card';
import { Badge } from '@/src/shared/components/ui/Badge';
import { SearchInput } from '@/src/shared/components/ui/SearchInput';

export default function InventoryManagement() {
  return (
    <AppContainer>
      <View className="pt-6">
        <Text className="text-2xl font-black text-gray-900 mb-6">Manajemen Inventaris</Text>
        <SearchInput placeholder="Cari nama barang atau SKU..." className="mb-6" />
        
        {/* Simple Stock List Card */}
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="mb-4 p-4 flex-row justify-between items-center">
            <View>
              <Text className="font-bold text-gray-900">Biji Kopi Arabika 1kg</Text>
              <Text className="text-gray-400 text-xs mt-1">Sisa: 24 Unit • SKU: Kopi-001</Text>
            </View>
            <Badge label="Stok Aman" variant="success" />
          </Card>
        ))}
      </View>
    </AppContainer>
  );
}