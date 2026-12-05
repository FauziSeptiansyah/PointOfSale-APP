import { Tabs } from "expo-router";
import { View, useWindowDimensions } from "react-native";
import { AppHeader } from "@/src/shared/components/layout/AppHeader";
import { Sidebar } from "@/src/shared/components/layout/Sidebar";
import { RoleGuard } from "@/src/core/navigations/guards/RoleGuard";
import { colors as C } from "@/src/shared/theme/colors";
import {
  LayoutDashboard,
  ShoppingCart,
  ClipboardList,
  LayoutGrid,
  MoreHorizontal,
} from "lucide-react-native";

export default function CashierLayout() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  return (
    <RoleGuard allowedRoles={["cashier"]}>
    <View style={{ flex: 1, flexDirection: "row", backgroundColor: "#F8F8F8" }}>
      {/* Sidebar — tablet/desktop only */}
      {isDesktop && <Sidebar role="cashier" />}

      <View style={{ flex: 1 }}>
        <AppHeader />

        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: isDesktop
              ? { display: "none" }
              : {
                  height: 70,
                  paddingBottom: 10,
                  paddingTop: 8,
                  backgroundColor: C.pageBg,
                  borderTopWidth: 1,
                  borderTopColor: C.border,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: -2 },
                  shadowOpacity: 0.06,
                  shadowRadius: 12,
                  elevation: 12,
                },
            tabBarActiveTintColor: C.blue,
            tabBarInactiveTintColor: C.textMuted,
            tabBarLabelStyle: {
              fontSize: 10,
              fontWeight: "700",
              letterSpacing: 0.3,
              marginTop: 2,
            },
          }}
        >
          {/* ── Dashboard ── */}
          <Tabs.Screen
            name="dashboard/index"
            options={{
              title: "Home",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={LayoutDashboard} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── POS ── */}
          <Tabs.Screen
            name="pos/index"
            options={{
              title: "POS",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={ShoppingCart} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── Orders ── */}
          <Tabs.Screen
            name="orders/index"
            options={{
              title: "Orders",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={ClipboardList} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── Tables ── */}
          <Tabs.Screen
            name="tables/index"
            options={{
              title: "Tables",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={LayoutGrid} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── More — Scanner & Profile hidup di sini di mobile ── */}
          <Tabs.Screen
            name="more/index"
            options={{
              title: "Lainnya",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={MoreHorizontal} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── Scanner — diakses via tombol scan di POS atau tab More ── */}
          <Tabs.Screen name="scanner/index" options={{ href: null }} />

          {/* ── Profile — diakses via tab More ── */}
          <Tabs.Screen name="profile/index" options={{ href: null }} />

          {/* ── Checkout & Receipt — diakses via floating cart di POS ── */}
          <Tabs.Screen name="checkout/index" options={{ href: null }} />
          <Tabs.Screen name="receipt/index" options={{ href: null }} />
        </Tabs>
      </View>
    </View>
    </RoleGuard>
  );
}

// ─── Tab Icon ─────────────────────────────────────────────────────────────────
// Active state: icon dibungkus pill biru soft — konsisten dengan badge sistem
const TabIcon = ({
  icon: Icon,
  color,
  focused,
}: {
  icon: any;
  color: string;
  focused: boolean;
}) => (
  <View
    style={{
      width: focused ? 44 : 28,
      height: 28,
      borderRadius: 99,
      backgroundColor: focused ? C.blueSoft : "transparent",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Icon size={20} color={color} strokeWidth={focused ? 2.5 : 2} />
  </View>
);