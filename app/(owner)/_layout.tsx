import { Tabs } from "expo-router";
import { View, useWindowDimensions } from "react-native";
import { AppHeader } from "@/src/shared/components/layout/AppHeader";
import { Sidebar } from "@/src/shared/components/layout/Sidebar";
import {
  LayoutDashboard,
  BarChart2,
  Package,
  Users,
  FileText,
  Store,
  Bell,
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

export default function OwnerLayout() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  return (
    <View style={{ flex: 1, flexDirection: "row", backgroundColor: "#F8F8F8" }}>
      {/* Sidebar — tablet/desktop only */}
      {isDesktop && <Sidebar role="owner" />}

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
          {/* ── Home ── */}
          <Tabs.Screen
            name="dashboard/index"
            options={{
              title: "Home",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={LayoutDashboard} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── Analytics ── */}
          <Tabs.Screen
            name="analytics/index"
            options={{
              title: "Analitik",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={BarChart2} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── Inventory ── */}
          <Tabs.Screen
            name="inventory/index"
            options={{
              title: "Inventori",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={Package} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── Members ── */}
          <Tabs.Screen
            name="members/index"
            options={{
              title: "Member",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={Users} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── Reports — mobile hidden, desktop sidebar ── */}
          <Tabs.Screen
            name="reports/index"
            options={
              isDesktop
                ? {
                    title: "Laporan",
                    tabBarIcon: ({ color, focused }) => (
                      <TabIcon icon={FileText} color={color} focused={focused} />
                    ),
                  }
                : { href: null }
            }
          />

          {/* ── Outlets — mobile hidden, desktop sidebar ── */}
          <Tabs.Screen
            name="outlets/index"
            options={
              isDesktop
                ? {
                    title: "Outlet",
                    tabBarIcon: ({ color, focused }) => (
                      <TabIcon icon={Store} color={color} focused={focused} />
                    ),
                  }
                : { href: null }
            }
          />

          {/* ── Notifications — mobile hidden, desktop sidebar ── */}
          <Tabs.Screen
            name="notifications/index"
            options={
              isDesktop
                ? {
                    title: "Notifikasi",
                    tabBarIcon: ({ color, focused }) => (
                      <TabIcon icon={Bell} color={color} focused={focused} />
                    ),
                  }
                : { href: null }
            }
          />

          {/* ── Profile ── */}
          <Tabs.Screen
            name="profile/index"
            options={{
              title: "Profil",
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