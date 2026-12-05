import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight, type LucideIcon } from 'lucide-react-native';

import { AppContainer } from '@/src/shared/components/layout/AppContainer';

export interface MoreMenuItem {
  icon: LucideIcon;
  label: string;
  description?: string;
  path: string;
  tint?: string;
}

interface MoreMenuProps {
  items: MoreMenuItem[];
}

export function MoreMenu({ items }: MoreMenuProps) {
  const router = useRouter();

  return (
    <AppContainer useScroll>
      <View style={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: '800', color: '#1C1C1E' }}>Lainnya</Text>
        <Text style={{ fontSize: 13, color: '#6B6B6B', marginTop: 4 }}>
          Menu tambahan yang tidak muat di tab utama
        </Text>
      </View>

      <View style={{ paddingHorizontal: 20, gap: 12 }}>
        {items.map((item) => (
          <Pressable
            key={item.path}
            onPress={() => router.push(item.path as any)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              borderWidth: 1,
              borderColor: 'rgba(0,0,0,0.06)',
              padding: 16,
            }}
          >
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                backgroundColor: item.tint ?? '#EAF1FB',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 14,
              }}
            >
              <item.icon size={20} color="#2F6FD1" strokeWidth={2.2} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: '700', color: '#1C1C1E' }}>
                {item.label}
              </Text>
              {item.description && (
                <Text style={{ fontSize: 12, color: '#8A8A8E', marginTop: 2 }}>
                  {item.description}
                </Text>
              )}
            </View>
            <ChevronRight size={18} color="#C7C7CC" />
          </Pressable>
        ))}
      </View>
    </AppContainer>
  );
}
