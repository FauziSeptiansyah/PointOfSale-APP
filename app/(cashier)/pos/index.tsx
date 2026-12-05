import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  StatusBar,
  useWindowDimensions,
  type ImageSourcePropType,
} from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";

import { AppContainer } from "@/src/shared/components/layout/AppContainer";
import { useAppDispatch, useAppSelector } from "@/src/lib/redux";
import { addItem } from "@/src/core/store/slices/cart.slice";
import { colors as C } from "@/src/shared/theme/colors";

import {
  Search,
  ShoppingBag,
  Plus,
  ScanLine,
  Star,
} from "lucide-react-native";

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

const CATEGORIES = ["Semua", "Favorit", "Kopi", "Non-Kopi", "Makanan", "Snack"];

interface Product {
  id: number;
  name: string;
  price: number;
  category: "Kopi" | "Non-Kopi" | "Makanan" | "Snack";
  image: ImageSourcePropType;
}

const PRODUCTS: Product[] = [
  { id: 1, name: "Caramel Macchiato", price: 35000, category: "Kopi", image: require("@/assets/images/products/coffee-1.jpg") },
  { id: 2, name: "Matcha Latte", price: 32000, category: "Non-Kopi", image: require("@/assets/images/products/dumplings.jpg") },
  { id: 3, name: "Americano", price: 25000, category: "Kopi", image: require("@/assets/images/products/coffee-2.jpg") },
  { id: 4, name: "Es Teh Susu", price: 18000, category: "Non-Kopi", image: require("@/assets/images/products/iced-tea.jpg") },
  { id: 5, name: "Croissant", price: 22000, category: "Makanan", image: require("@/assets/images/products/rice.jpg") },
  { id: 6, name: "Egg Toast", price: 28000, category: "Makanan", image: require("@/assets/images/products/noodles.jpg") },
  { id: 7, name: "Kentang Goreng", price: 19000, category: "Snack", image: require("@/assets/images/products/seafood-fries.jpg") },
  { id: 8, name: "Cappuccino", price: 30000, category: "Kopi", image: require("@/assets/images/products/coffee-1.jpg") },
  { id: 9, name: "Paket Kopi + Croissant", price: 48000, category: "Makanan", image: require("@/assets/images/products/fried-wonton.jpg") },
];

const DEFAULT_FAVORITES = [1, 3];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────

export default function POSScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { items, taxRate } = useAppSelector((state) => state.cart);
  const { width } = useWindowDimensions();
  const isTablet = width >= 768;

  const [activeCategory, setActiveCategory] = useState("Semua");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>(DEFAULT_FAVORITES);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory =
        activeCategory === "Semua" ||
        (activeCategory === "Favorit" && favorites.includes(product.id)) ||
        product.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [search, activeCategory, favorites]);

  const cartCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartTotal = subtotal + subtotal * taxRate;

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  return (
    <AppContainer>
      <StatusBar barStyle="dark-content" backgroundColor={C.pageBg} />

      <View style={{ flex: 1, backgroundColor: C.pageBg }}>
        {/* ───────────────── HEADER ───────────────── */}

        <View style={{ paddingHorizontal: 20, paddingTop: 58, paddingBottom: 16 }}>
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
              value={search}
              onChangeText={setSearch}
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
              onPress={() => router.push("/(cashier)/scanner")}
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
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 16, gap: 8 }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setActiveCategory(cat)}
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
          {filteredProducts.length === 0 ? (
            <View style={{ width: "100%", alignItems: "center", paddingTop: 60 }}>
              <Text style={{ color: C.textMuted, fontSize: 13, fontWeight: "600" }}>
                Produk tidak ditemukan
              </Text>
            </View>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isTablet={isTablet}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={() => toggleFavorite(product.id)}
                onAdd={() =>
                  dispatch(
                    addItem({ productId: product.id, name: product.name, price: product.price })
                  )
                }
              />
            ))
          )}
        </ScrollView>

        {/* ───────────────── FLOATING CART ───────────────── */}

        {cartCount > 0 && (
          <View style={{ position: "absolute", bottom: 24, left: 20, right: 20 }}>
            <Pressable
              onPress={() => router.push("/(cashier)/checkout")}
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
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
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
                  <Text style={{ fontSize: 15, fontWeight: "800", color: "#FFFFFF", letterSpacing: -0.3 }}>
                    {cartCount} Item
                  </Text>
                </View>
              </View>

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
                <Text style={{ fontSize: 17, fontWeight: "800", color: "#FFFFFF", letterSpacing: -0.4 }}>
                  Rp {cartTotal.toLocaleString("id-ID")}
                </Text>
              </View>
            </Pressable>
          </View>
        )}
      </View>
    </AppContainer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCT CARD
// ─────────────────────────────────────────────────────────────────────────────

const ProductCard = ({
  product,
  isTablet,
  isFavorite,
  onToggleFavorite,
  onAdd,
}: {
  product: Product;
  isTablet: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onAdd: () => void;
}) => (
  <View
    style={[
      {
        width: isTablet ? "23%" : "47.5%",
        backgroundColor: C.cardBg,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: C.border,
        overflow: "hidden",
      },
      cardShadow,
    ]}
  >
    {/* Foto produk */}
    <View
      style={{
        height: 120,
        backgroundColor: C.cardInner,
        borderBottomWidth: 1,
        borderBottomColor: C.border,
      }}
    >
      <Image
        source={product.image}
        style={{ height: "100%", width: "100%" }}
        contentFit="cover"
        transition={150}
      />

      <Pressable
        onPress={onToggleFavorite}
        style={{
          position: "absolute",
          top: 8,
          left: 8,
          width: 28,
          height: 28,
          borderRadius: 9,
          backgroundColor: "rgba(255,255,255,0.9)",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Star
          size={14}
          color={isFavorite ? C.amber : C.textMuted}
          fill={isFavorite ? C.amber : "transparent"}
          strokeWidth={2}
        />
      </Pressable>
    </View>

    {/* Info */}
    <View style={{ padding: 12 }}>
      <Text
        numberOfLines={1}
        style={{ fontSize: 13, fontWeight: "700", color: C.textPrimary, letterSpacing: -0.2, marginBottom: 4 }}
      >
        {product.name}
      </Text>

      <Text style={{ fontSize: 14, fontWeight: "800", color: C.blue, letterSpacing: -0.3 }}>
        Rp {product.price.toLocaleString("id-ID")}
      </Text>

      {/* Add button */}
      <Pressable
        onPress={onAdd}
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
