import React, { useMemo, useState } from 'react';
import { View, Text, Switch } from 'react-native';
import { AppContainer } from '@/src/shared/components/layout/AppContainer';
import { Card } from '@/src/shared/components/ui/Card';
import { Badge } from '@/src/shared/components/ui/Badge';
import { SearchInput } from '@/src/shared/components/ui/SearchInput';

interface StockItem {
  id: number;
  name: string;
  sku: string;
  stock: number;
  available: boolean;
}

const INITIAL_STOCK: StockItem[] = [
  { id: 1, name: 'Biji Kopi Arabika 1kg', sku: 'Kopi-001', stock: 24, available: true },
  { id: 2, name: 'Susu Oat 1L', sku: 'Susu-002', stock: 3, available: true },
  { id: 3, name: 'Sirup Karamel', sku: 'Sirup-003', stock: 0, available: false },
  { id: 4, name: 'Roti Croissant', sku: 'Roti-004', stock: 18, available: true },
];

export default function QuickStockToggle() {
  const [search, setSearch] = useState('');
  const [items, setItems] = useState(INITIAL_STOCK);

  const filtered = useMemo(
    () =>
      items.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.sku.toLowerCase().includes(search.toLowerCase())
      ),
    [items, search]
  );

  const toggleAvailability = (id: number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, available: !item.available } : item))
    );
  };

  return (
    <AppContainer>
      <View className="pt-6 px-0">
        <Text className="text-2xl font-black text-gray-900 mb-1">Stok Cepat</Text>
        <Text className="text-sm text-gray-400 mb-6">
          Aktifkan/nonaktifkan ketersediaan produk. Pengelolaan stok lengkap ada di Admin Web Portal.
        </Text>
        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Cari nama barang atau SKU..."
          className="mb-6"
        />

        {filtered.map((item) => (
          <Card key={item.id} className="mb-4 p-4 flex-row justify-between items-center">
            <View className="flex-1 mr-3">
              <Text className="font-bold text-gray-900">{item.name}</Text>
              <Text className="text-gray-400 text-xs mt-1">
                Sisa: {item.stock} Unit • SKU: {item.sku}
              </Text>
              <View className="mt-2 self-start">
                <Badge
                  label={item.available ? 'Tersedia' : 'Habis'}
                  variant={item.available ? 'success' : 'error'}
                />
              </View>
            </View>
            <Switch
              value={item.available}
              onValueChange={() => toggleAvailability(item.id)}
              trackColor={{ false: '#E5E7EB', true: '#93C5FD' }}
              thumbColor={item.available ? '#2563EB' : '#9CA3AF'}
            />
          </Card>
        ))}
      </View>
    </AppContainer>
  );
}
