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

import {
  Search,
  ShoppingBag,
  Plus,
  ScanLine,
} from "lucide-react-native";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS — same system as admin & cashier dashboard
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  // Base
  pageBg: "#FFFFFF",
  cardBg: "#FFFFFF",
  cardInner: "#F8F8F8",

  // Typography
  textPrimary: "#1C1C1E",
  textSecondary: "#6B6B6B",
  textMuted: "#ADADAD",
  textLabel: "#B0B0B0",

  // Borders
  border: "rgba(0,0,0,0.07)",

  // Blue
  blue: "#2F6FD1",
  blueSoft: "#EAF1FB",
  blueBorder: "rgba(47,111,209,0.15)",

  // Green
  green: "#1E8F60",
  greenSoft: "#E6F5EE",
  greenBorder: "rgba(30,143,96,0.15)",

  // Amber
  amber: "#B8720F",
  amberSoft: "#FBF0E0",
  amberBorder: "rgba(184,114,15,0.15)",
};

// ─────────────────────────────────────────────────────────────────────────────
// SHADOWS — same as admin
// ─────────────────────────────────────────────────────────────────────────────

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

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────────────────

const CATEGORIES = ["Semua", "Kopi", "Non-Kopi", "Makanan", "Snack"];

const PRODUCTS = [
  { id: 1, name: "Caramel Macchiato", price: 35000 },
  { id: 2, name: "Matcha Latte", price: 32000 },
  { id: 3, name: "Americano", price: 25000 },
  { id: 4, name: "Es Teh Susu", price: 18000 },
  { id: 5, name: "Croissant", price: 22000 },
  { id: 6, name: "Egg Toast", price: 28000 },
];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function POSScreen() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [cartCount] = useState(3);
  const [cartTotal] = useState(105000);

  return (
    <AppContainer>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />

      <View style={{ flex: 1, backgroundColor: C.pageBg }}>

        {/* ───────────────── HEADER ───────────────── */}

        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 58,
            paddingBottom: 16,
          }}
        >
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
            Kasir
          </Text>

          <Text
            style={{
              fontSize: 26,
              fontWeight: "800",
              color: C.textPrimary,
              letterSpacing: -0.6,
              lineHeight: 30,
              marginBottom: 16,
            }}
          >
            Point of Sale
          </Text>

          {/* ── Search Bar ── */}
          <View
            style={[
              {
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: C.cardBg,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: C.border,
                paddingHorizontal: 14,
                paddingVertical: 12,
                gap: 10,
              },
              cardShadow,
            ]}
          >
            <Search size={16} color={C.textMuted} strokeWidth={2} />

            <TextInput
              placeholder="Cari menu atau scan barcode..."
              placeholderTextColor={C.textMuted}
              style={{
                flex: 1,
                fontSize: 14,
                fontWeight: "500",
                color: C.textPrimary,
                letterSpacing: -0.1,
              }}
            />

            <Pressable
              style={({ pressed }) => ({
                width: 34,
                height: 34,
                borderRadius: 11,
                backgroundColor: C.blueSoft,
                borderWidth: 1,
                borderColor: C.blueBorder,
                alignItems: "center",
                justifyContent: "center",
                opacity: pressed ? 0.8 : 1,
              })}
            >
              <ScanLine size={15} color={C.blue} strokeWidth={2.2} />
            </Pressable>
          </View>
        </View>

        {/* ───────────────── CATEGORIES ───────────────── */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 16,
            gap: 8,
          }}
        >
          {CATEGORIES.map((cat, i) => {
            const isActive = activeCategory === i;
            return (
              <Pressable
                key={i}
                onPress={() => setActiveCategory(i)}
                style={({ pressed }) => ({
                  paddingHorizontal: 18,
                  paddingVertical: 9,
                  borderRadius: 99,
                  backgroundColor: isActive ? C.blue : C.cardBg,
                  borderWidth: 1,
                  borderColor: isActive ? C.blue : C.border,
                  opacity: pressed ? 0.85 : 1,
                  ...(!isActive ? cardShadow : {}),
                })}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "700",
                    color: isActive ? "#FFFFFF" : C.textSecondary,
                    letterSpacing: 0.2,
                  }}
                >
                  {cat}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* ───────────────── PRODUCT GRID ───────────────── */}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: 120,
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ScrollView>

        {/* ───────────────── FLOATING CART ───────────────── */}

        <View
          style={{
            position: "absolute",
            bottom: 24,
            left: 20,
            right: 20,
          }}
        >
          <Pressable
            style={({ pressed }) => [
              {
                backgroundColor: C.blue,
                borderRadius: 22,
                paddingHorizontal: 20,
                paddingVertical: 18,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: pressed ? 0.9 : 1,
              },
              cardShadowLg,
            ]}
          >
            {/* Left — icon + count */}
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
            >
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 13,
                  backgroundColor: "rgba(255,255,255,0.18)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ShoppingBag size={18} color="#FFFFFF" strokeWidth={2.2} />
              </View>

              <View>
                <Text
                  style={{
                    fontSize: 10,
                    fontWeight: "700",
                    color: "rgba(255,255,255,0.7)",
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    marginBottom: 2,
                  }}
                >
                  Keranjang
                </Text>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "800",
                    color: "#FFFFFF",
                    letterSpacing: -0.3,
                  }}
                >
                  {cartCount} Item
                </Text>
              </View>
            </View>

            {/* Right — total */}
            <View style={{ alignItems: "flex-end" }}>
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: "700",
                  color: "rgba(255,255,255,0.7)",
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  marginBottom: 2,
                }}
              >
                Total
              </Text>
              <Text
                style={{
                  fontSize: 17,
                  fontWeight: "800",
                  color: "#FFFFFF",
                  letterSpacing: -0.4,
                }}
              >
                Rp {cartTotal.toLocaleString("id-ID")}
              </Text>
            </View>
          </Pressable>
        </View>
      </View>
    </AppContainer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCT CARD
// ─────────────────────────────────────────────────────────────────────────────

const ProductCard = ({ product }: { product: (typeof PRODUCTS)[0] }) => (
  <View
    style={[
      {
        width: "47.5%",
        backgroundColor: C.cardBg,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: C.border,
        overflow: "hidden",
      },
      cardShadow,
    ]}
  >
    {/* Image placeholder */}
    <View
      style={{
        height: 120,
        backgroundColor: C.cardInner,
        borderBottomWidth: 1,
        borderBottomColor: C.border,
      }}
    />

    {/* Info */}
    <View style={{ padding: 12 }}>
      <Text
        numberOfLines={1}
        style={{
          fontSize: 13,
          fontWeight: "700",
          color: C.textPrimary,
          letterSpacing: -0.2,
          marginBottom: 4,
        }}
      >
        {product.name}
      </Text>

      <Text
        style={{
          fontSize: 14,
          fontWeight: "800",
          color: C.blue,
          letterSpacing: -0.3,
        }}
      >
        Rp {product.price.toLocaleString("id-ID")}
      </Text>

      {/* Add button */}
      <Pressable
        style={({ pressed }) => ({
          position: "absolute",
          bottom: 12,
          right: 12,
          width: 34,
          height: 34,
          borderRadius: 11,
          backgroundColor: C.textPrimary,
          alignItems: "center",
          justifyContent: "center",
          opacity: pressed ? 0.8 : 1,
        })}
      >
        <Plus size={16} color="#FFFFFF" strokeWidth={2.5} />
      </Pressable>
    </View>
  </View>
);