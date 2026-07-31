import { Tabs } from "expo-router";
import { View, useWindowDimensions } from "react-native";
import { AppHeader } from "@/src/shared/components/layout/AppHeader";
import { Sidebar } from "@/src/shared/components/layout/Sidebar";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Store,
  Settings,
  ScrollText,
  UserCircle,
} from "lucide-react-native";

// ─── Design Tokens (same system) ─────────────────────────────────────────────
const C = {
  pageBg: "#FFFFFF",
  border: "rgba(0,0,0,0.07)",
  textMuted: "#ADADAD",
  blue: "#2F6FD1",
};

export default function AdminLayout() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  return (
    <View style={{ flex: 1, flexDirection: "row", backgroundColor: "#F8F8F8" }}>
      {/* Sidebar — tablet/desktop only */}
      {isDesktop && <Sidebar role="admin" />}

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
                  // Shadow ke atas — sama kayak cardShadow tapi di-flip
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

          {/* ── Outlet ── */}
          <Tabs.Screen
            name="outlets/index"
            options={{
              title: "Outlet",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={Store} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── User ── */}
          <Tabs.Screen
            name="users/index"
            options={{
              title: "User",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={Users} color={color} focused={focused} />
              ),
            }}
          />

          {/* ── Role — mobile hidden, desktop sidebar ── */}
          <Tabs.Screen
            name="roles/index"
            options={
              isDesktop
                ? {
                    title: "Role",
                    tabBarIcon: ({ color, focused }) => (
                      <TabIcon icon={ShieldCheck} color={color} focused={focused} />
                    ),
                  }
                : { href: null }
            }
          />

          {/* ── Logs — mobile hidden, desktop sidebar ── */}
          <Tabs.Screen
            name="logs/index"
            options={
              isDesktop
                ? {
                    title: "Logs",
                    tabBarIcon: ({ color, focused }) => (
                      <TabIcon icon={ScrollText} color={color} focused={focused} />
                    ),
                  }
                : { href: null }
            }
          />

          {/* ── Setting ── */}
          <Tabs.Screen
            name="settings/index"
            options={{
              title: "Setting",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon icon={Settings} color={color} focused={focused} />
              ),
            }}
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
      backgroundColor: focused ? "#EAF1FB" : "transparent",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <Icon size={20} color={color} strokeWidth={focused ? 2.5 : 2} />
  </View>
);