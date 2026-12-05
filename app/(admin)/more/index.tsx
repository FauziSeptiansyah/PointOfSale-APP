import React from 'react';
import { ScrollText, Settings } from 'lucide-react-native';

import { MoreMenu } from '@/src/shared/components/layout/MoreMenu';

export default function AdminMore() {
  return (
    <MoreMenu
      items={[
        {
          icon: ScrollText,
          label: 'Logs',
          description: 'Audit log & aktivitas sistem',
          path: '/(admin)/logs',
        },
        {
          icon: Settings,
          label: 'Setting',
          description: 'Preferensi aplikasi',
          path: '/(admin)/settings',
        },
      ]}
    />
  );
}
