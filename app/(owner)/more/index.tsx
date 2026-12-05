import React from 'react';
import { Package, FileText, Store, UserCircle, Users } from 'lucide-react-native';

import { MoreMenu } from '@/src/shared/components/layout/MoreMenu';

export default function OwnerMore() {
  return (
    <MoreMenu
      items={[
        {
          icon: Users,
          label: 'Retensi Pelanggan',
          description: 'RFM, churn prediction, CLV, kunjungan',
          path: '/(owner)/retention',
        },
        {
          icon: Package,
          label: 'Inventori',
          description: 'Toggle stok tersedia / habis',
          path: '/(owner)/inventory',
        },
        {
          icon: FileText,
          label: 'Laporan',
          description: 'Ringkasan laporan keuangan',
          path: '/(owner)/reports',
        },
        {
          icon: Store,
          label: 'Outlet',
          description: 'Performa & ranking outlet',
          path: '/(owner)/outlets',
        },
        {
          icon: UserCircle,
          label: 'Profil',
          description: 'Akun dan pengaturan bisnis',
          path: '/(owner)/profile',
        },
      ]}
    />
  );
}
