import { Tabs } from "expo-router";
import { View, useWindowDimensions } from "react-native";
import { AppHeader } from "@/src/shared/components/layout/AppHeader";
import { Sidebar } from "@/src/shared/components/layout/Sidebar";
import {
  LayoutDashboard,
  ShoppingCart,
  ClipboardList,
  LayoutGrid,
  ScanLine,
  UserCircle,
} from "lucide-react-native";

// ─── Design Tokens (same system) ─────────────────────────────────────────────
const C = {
  pageBg: "#FFFFFF",
  border: "rgba(0,0,0,0.07)",
  textMuted: "#ADADAD",
  blue: "#2F6FD1",
  blueSoft: "#EAF1FB",
};

export default function CashierLayout() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  return (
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

          {/* ── Tables — mobile hidden on small, shown on tablet+ ── */}
          <Tabs.Screen
            name="tables/index"
            options={
              isDesktop
                ? {
                    title: "Tables",
                    tabBarIcon: ({ color, focused }) => (
                      <TabIcon icon={LayoutGrid} color={color} focused={focused} />
                    ),
                  }
                : { href: null }
            }
          />

          {/* ── Scanner — mobile hidden, accessible via POS screen ── */}
          <Tabs.Screen
            name="scanner/index"
            options={
              isDesktop
                ? {
                    title: "Scanner",
                    tabBarIcon: ({ color, focused }) => (
                      <TabIcon icon={ScanLine} color={color} focused={focused} />
                    ),
                  }
                : { href: null }
            }
          />

          {/* ── Profile ── */}
          <Tabs.Screen
            name="profile/index"
            options={{
              title: "Profile",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={UserCircle} color={color} focused={focused} />
              ),
            }}
          />
        </Tabs>
      </View>
    </View>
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