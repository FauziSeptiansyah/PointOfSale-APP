import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StatusBar,
} from "react-native";
import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { Button } from "@/src/shared/components/ui/Button";
import {
  Search,
  UserPlus,
  Shield,
  ShieldCheck,
  ShieldAlert,
  MoreHorizontal,
  Mail,
  Store,
  ChevronRight,
} from "lucide-react-native";

// ─── Design Tokens (same system) ─────────────────────────────────────────────
const C = {
  pageBg: "#FFFFFF",
  cardBg: "#FFFFFF",
  cardInner: "#F8F8F8",

  textPrimary: "#1C1C1E",
  textSecondary: "#6B6B6B",
  textMuted: "#ADADAD",
  textLabel: "#B0B0B0",

  border: "rgba(0,0,0,0.07)",
  borderMid: "rgba(0,0,0,0.10)",

  blue: "#2F6FD1",
  blueSoft: "#EAF1FB",
  blueBorder: "rgba(47,111,209,0.15)",

  green: "#1E8F60",
  greenSoft: "#E6F5EE",
  greenBorder: "rgba(30,143,96,0.15)",

  red: "#C43B3B",
  redSoft: "#FBEAEA",
  redBorder: "rgba(196,59,59,0.15)",

  amber: "#B8720F",
  amberSoft: "#FBF0E0",
  amberBorder: "rgba(184,114,15,0.15)",

  violet: "#6D51A1",
  violetSoft: "#F0ECF9",
  violetBorder: "rgba(109,81,161,0.15)",
};

const cardShadow = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.07,
  shadowRadius: 14,
  elevation: 4,
};

const cardShadowLg = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.09,
  shadowRadius: 22,
  elevation: 7,
};

// ─── Types & Data ─────────────────────────────────────────────────────────────
type UserRole = "admin" | "kasir" | "supervisor";
type UserStatus = "active" | "inactive";

interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  outlet: string;
  lastActive: string;
  initials: string;
  avatarColor: string;
}

const USERS: User[] = [
  {
    id: 1,
    name: "Budi Santoso",
    email: "budi@outlet.co.id",
    role: "admin",
    status: "active",
    outlet: "Sudirman",
    lastActive: "Baru saja",
    initials: "BS",
    avatarColor: C.blue,
  },
  {
    id: 2,
    name: "Rina Kusuma",
    email: "rina@outlet.co.id",
    role: "supervisor",
    status: "active",
    outlet: "Kuningan",
    lastActive: "10 menit lalu",
    initials: "RK",
    avatarColor: C.violet,
  },
  {
    id: 3,
    name: "Dani Pratama",
    email: "dani@outlet.co.id",
    role: "kasir",
    status: "active",
    outlet: "Sudirman",
    lastActive: "32 menit lalu",
    initials: "DP",
    avatarColor: C.green,
  },
  {
    id: 4,
    name: "Siti Rahayu",
    email: "siti@outlet.co.id",
    role: "kasir",
    status: "inactive",
    outlet: "Gatot Subroto",
    lastActive: "3 hari lalu",
    initials: "SR",
    avatarColor: C.amber,
  },
];

const ROLE_CONFIG: Record<
  UserRole,
  { label: string; color: string; soft: string; border: string; icon: any }
> = {
  admin: {
    label: "Admin",
    color: C.blue,
    soft: C.blueSoft,
    border: C.blueBorder,
    icon: ShieldAlert,
  },
  supervisor: {
    label: "Supervisor",
    color: C.violet,
    soft: C.violetSoft,
    border: C.violetBorder,
    icon: ShieldCheck,
  },
  kasir: {
    label: "Kasir",
    color: C.green,
    soft: C.greenSoft,
    border: C.greenBorder,
    icon: Shield,
  },
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function UserManagement() {
  const [query, setQuery] = useState("");

  const filtered = USERS.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase())
  );

  const totalActive = USERS.filter((u) => u.status === "active").length;
  const totalInactive = USERS.filter((u) => u.status === "inactive").length;

  return (
    <AppContainer>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />

      <View style={{ flex: 1, backgroundColor: C.pageBg }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 52 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* ── HEADER ────────────────────────────────────────────────── */}
          <View
            style={{
              paddingHorizontal: 20,
              paddingTop: 58,
              paddingBottom: 20,
              flexDirection: "row",
              alignItems: "flex-start",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flex: 1, marginRight: 16 }}>
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: "700",
                  color: C.textMuted,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Access Control
              </Text>
              <Text
                style={{
                  fontSize: 26,
                  fontWeight: "800",
                  color: C.textPrimary,
                  letterSpacing: -0.6,
                  lineHeight: 30,
                }}
              >
                User Management
              </Text>
              <Text
                style={{
                  fontSize: 13,
                  color: C.textMuted,
                  marginTop: 6,
                  letterSpacing: -0.1,
                }}
              >
                Kelola akses dan akun seluruh staf.
              </Text>
            </View>

            {/* Add User button */}
            <Pressable
              style={({ pressed }) => [
                {
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 7,
                  backgroundColor: C.blue,
                  borderRadius: 14,
                  paddingHorizontal: 14,
                  paddingVertical: 12,
                  opacity: pressed ? 0.88 : 1,
                },
                cardShadow,
              ]}
            >
              <UserPlus size={16} color="#fff" strokeWidth={2.2} />
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: "700",
                  color: "#fff",
                  letterSpacing: 0.1,
                }}
              >
                Add User
              </Text>
            </Pressable>
          </View>

          {/* ── SUMMARY PILLS ───────────────────────────────────────────── */}
          <View
            style={{
              paddingHorizontal: 20,
              flexDirection: "row",
              gap: 10,
              marginBottom: 20,
            }}
          >
            <SummaryPill
              count={USERS.length}
              label="Total"
              color={C.blue}
              soft={C.blueSoft}
              border={C.blueBorder}
            />
            <SummaryPill
              count={totalActive}
              label="Aktif"
              color={C.green}
              soft={C.greenSoft}
              border={C.greenBorder}
            />
            <SummaryPill
              count={totalInactive}
              label="Nonaktif"
              color={C.red}
              soft={C.redSoft}
              border={C.redBorder}
            />
          </View>

          {/* ── SEARCH BAR ──────────────────────────────────────────────── */}
          <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
            <View
              style={[
                {
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: C.cardBg,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: C.borderMid,
                  paddingHorizontal: 14,
                  paddingVertical: 13,
                  gap: 10,
                },
                cardShadow,
              ]}
            >
              <Search size={17} color={C.textMuted} strokeWidth={2} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Cari nama atau email..."
                placeholderTextColor={C.textMuted}
                style={{
                  flex: 1,
                  fontSize: 14,
                  color: C.textPrimary,
                  letterSpacing: -0.1,
                  padding: 0,
                }}
              />
              {query.length > 0 && (
                <Pressable onPress={() => setQuery("")}>
                  <Text style={{ fontSize: 12, color: C.blue, fontWeight: "600" }}>
                    Reset
                  </Text>
                </Pressable>
              )}
            </View>
          </View>

          {/* ── USER LIST ───────────────────────────────────────────────── */}
          <View style={{ paddingHorizontal: 20, gap: 12 }}>
            {filtered.length === 0 ? (
              <View
                style={[
                  {
                    backgroundColor: C.cardBg,
                    borderRadius: 24,
                    borderWidth: 1,
                    borderColor: C.border,
                    borderStyle: "dashed",
                    paddingVertical: 48,
                    alignItems: "center",
                    justifyContent: "center",
                  },
                ]}
              >
                <Text
                  style={{
                    fontSize: 13,
                    color: C.textMuted,
                    fontStyle: "italic",
                  }}
                >
                  Tidak ada user ditemukan.
                </Text>
              </View>
            ) : (
              filtered.map((user) => <UserCard key={user.id} user={user} />)
            )}
          </View>
        </ScrollView>
      </View>
    </AppContainer>
  );
}

// ─── Summary Pill ─────────────────────────────────────────────────────────────
const SummaryPill = ({
  count,
  label,
  color,
  soft,
  border,
}: {
  count: number;
  label: string;
  color: string;
  soft: string;
  border: string;
}) => (
  <View
    style={[
      {
        flex: 1,
        backgroundColor: soft,
        borderRadius: 14,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: border,
        alignItems: "center",
      },
      cardShadow,
    ]}
  >
    <Text
      style={{
        fontSize: 22,
        fontWeight: "800",
        color: color,
        letterSpacing: -0.5,
        marginBottom: 2,
      }}
    >
      {count}
    </Text>
    <Text
      style={{
        fontSize: 10,
        fontWeight: "700",
        color: color,
        letterSpacing: 0.8,
        opacity: 0.75,
        textTransform: "uppercase",
      }}
    >
      {label}
    </Text>
  </View>
);

// ─── User Card ────────────────────────────────────────────────────────────────
const UserCard = ({ user }: { user: User }) => {
  const role = ROLE_CONFIG[user.role];
  const RoleIcon = role.icon;
  const isActive = user.status === "active";

  return (
    <Pressable
      style={({ pressed }) => [
        {
          backgroundColor: C.cardBg,
          borderRadius: 22,
          borderWidth: 1,
          borderColor: C.border,
          overflow: "hidden",
          opacity: pressed ? 0.96 : 1,
        },
        cardShadowLg,
      ]}
    >
      {/* Role-colored top strip */}
      <View
        style={{ height: 3, backgroundColor: role.color, opacity: 0.5 }}
      />

      <View style={{ padding: 18 }}>
        {/* ── ROW 1: Avatar + Name + More ───────────────────────────── */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          {/* Avatar */}
          <View
            style={{
              width: 50,
              height: 50,
              borderRadius: 16,
              backgroundColor: user.avatarColor + "22",
              borderWidth: 1,
              borderColor: user.avatarColor + "30",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontWeight: "800",
                color: user.avatarColor,
                letterSpacing: -0.3,
              }}
            >
              {user.initials}
            </Text>
          </View>

          {/* Name & email */}
          <View style={{ marginLeft: 13, flex: 1 }}>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "700",
                color: C.textPrimary,
                letterSpacing: -0.2,
                marginBottom: 4,
              }}
              numberOfLines={1}
            >
              {user.name}
            </Text>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
            >
              <Mail size={10} color={C.textMuted} strokeWidth={2} />
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "500",
                  color: C.textMuted,
                  letterSpacing: 0.1,
                }}
                numberOfLines={1}
              >
                {user.email}
              </Text>
            </View>
          </View>

          {/* More options */}
          <Pressable
            style={{
              width: 34,
              height: 34,
              borderRadius: 11,
              backgroundColor: C.cardInner,
              borderWidth: 1,
              borderColor: C.border,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MoreHorizontal size={15} color={C.textSecondary} strokeWidth={2} />
          </Pressable>
        </View>

        {/* ── BADGES ROW ────────────────────────────────────────────── */}
        <View
          style={{
            marginTop: 14,
            flexDirection: "row",
            gap: 8,
          }}
        >
          {/* Role badge */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              backgroundColor: role.soft,
              borderRadius: 99,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderWidth: 1,
              borderColor: role.border,
            }}
          >
            <RoleIcon size={11} color={role.color} strokeWidth={2.2} />
            <Text
              style={{
                fontSize: 10,
                fontWeight: "700",
                color: role.color,
                letterSpacing: 0.5,
              }}
            >
              {role.label}
            </Text>
          </View>

          {/* Active / Inactive badge */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
              backgroundColor: isActive ? C.greenSoft : C.redSoft,
              borderRadius: 99,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderWidth: 1,
              borderColor: isActive ? C.greenBorder : C.redBorder,
            }}
          >
            <View
              style={{
                width: 5,
                height: 5,
                borderRadius: 99,
                backgroundColor: isActive ? C.green : C.red,
              }}
            />
            <Text
              style={{
                fontSize: 10,
                fontWeight: "700",
                color: isActive ? C.green : C.red,
                letterSpacing: 0.5,
              }}
            >
              {isActive ? "Aktif" : "Nonaktif"}
            </Text>
          </View>
        </View>

        {/* ── OUTLET + LAST ACTIVE ROW ──────────────────────────────── */}
        <View
          style={{
            marginTop: 12,
            flexDirection: "row",
            gap: 10,
          }}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: C.cardInner,
              borderRadius: 13,
              paddingVertical: 10,
              paddingHorizontal: 12,
              borderWidth: 1,
              borderColor: C.border,
              flexDirection: "row",
              alignItems: "center",
              gap: 7,
            }}
          >
            <Store size={12} color={C.textMuted} strokeWidth={2} />
            <View>
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "700",
                  color: C.textLabel,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                Outlet
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: C.textSecondary,
                  letterSpacing: -0.1,
                }}
              >
                {user.outlet}
              </Text>
            </View>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: C.cardInner,
              borderRadius: 13,
              paddingVertical: 10,
              paddingHorizontal: 12,
              borderWidth: 1,
              borderColor: C.border,
              flexDirection: "row",
              alignItems: "center",
              gap: 7,
            }}
          >
            <View
              style={{
                width: 6,
                height: 6,
                borderRadius: 99,
                backgroundColor: isActive ? C.green : C.textMuted,
              }}
            />
            <View>
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "700",
                  color: C.textLabel,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                Last Active
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: C.textSecondary,
                  letterSpacing: -0.1,
                }}
              >
                {user.lastActive}
              </Text>
            </View>
          </View>
        </View>

        {/* ── FOOTER ────────────────────────────────────────────────── */}
        <View
          style={{
            marginTop: 14,
            paddingTop: 14,
            borderTopWidth: 1,
            borderTopColor: C.border,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{
              fontSize: 12,
              color: C.textMuted,
              letterSpacing: -0.1,
              flex: 1,
            }}
            numberOfLines={1}
          >
            ID #{user.id.toString().padStart(4, "0")} · {user.email}
          </Text>

          <Pressable
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 3,
              backgroundColor: C.blueSoft,
              borderRadius: 99,
              paddingHorizontal: 13,
              paddingVertical: 7,
              borderWidth: 1,
              borderColor: C.blueBorder,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontWeight: "700",
                color: C.blue,
                letterSpacing: 0.1,
              }}
            >
              Detail
            </Text>
            <ChevronRight size={13} color={C.blue} strokeWidth={2.5} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};