import React from 'react';
import { ScanLine, UserCircle } from 'lucide-react-native';

import { MoreMenu } from '@/src/shared/components/layout/MoreMenu';

export default function CashierMore() {
  return (
    <MoreMenu
      items={[
        {
          icon: ScanLine,
          label: 'Scanner',
          description: 'Scan barcode / QR produk',
          path: '/(cashier)/scanner',
        },
        {
          icon: UserCircle,
          label: 'Profile',
          description: 'Akun, shift, dan pengaturan',
          path: '/(cashier)/profile',
        },
      ]}
    />
  );
}
