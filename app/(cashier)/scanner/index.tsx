import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StatusBar,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { useAppDispatch, useAppSelector } from "@/src/lib/redux";
import { addItem } from "@/src/core/store/slices/cart.slice";
import {
  X,
  Zap,
  ZapOff,
  ChevronLeft,
  ScanLine,
  Search,
  ShoppingBag,
  CheckCircle,
} from "lucide-react-native";

// ─── Design Tokens ─────────────────────────────────────────────────────────
// Dark variant — scanner is a fullscreen dark UI
const C = {
  // Dark base
  pageBg: "#0A0A0A",
  surface: "rgba(255,255,255,0.07)",
  surfaceStrong: "rgba(255,255,255,0.12)",
  surfaceBorder: "rgba(255,255,255,0.10)",

  // Typography
  textPrimary: "#FFFFFF",
  textSecondary: "rgba(255,255,255,0.65)",
  textMuted: "rgba(255,255,255,0.35)",

  // Accents — same palette as rest of app
  blue: "#2F6FD1",
  blueSoft: "rgba(47,111,209,0.20)",
  blueBorder: "rgba(47,111,209,0.35)",
  blueGlow: "rgba(47,111,209,0.45)",

  green: "#1E8F60",
  greenSoft: "rgba(30,143,96,0.20)",
  greenBorder: "rgba(30,143,96,0.35)",

  red: "#C43B3B",
  redSoft: "rgba(196,59,59,0.18)",
  redBorder: "rgba(196,59,59,0.35)",

  amber: "#B8720F",
  amberSoft: "rgba(184,114,15,0.18)",
  amberBorder: "rgba(184,114,15,0.35)",

  // Scanner
  scannerBorder: "rgba(255,255,255,0.85)",
  scannerCorner: "#FFFFFF",
  scanLine: "#2F6FD1",
};

// ─── Mock last scanned ──────────────────────────────────────────────────────
interface ScannedItem {
  productId: number;
  name: string;
  sku: string;
  price: number;
  stock: number;
}

const MOCK_RESULT: ScannedItem = {
  productId: 1,
  name: "Caramel Macchiato",
  sku: "SKU-CM-001",
  price: 35000,
  stock: 12,
};

// ─── Main Screen ────────────────────────────────────────────────────────────
export default function ScannerScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.qty, 0)
  );

  const [torch, setTorch] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const [manualCode, setManualCode] = useState("");

  const handleSimulateScan = () => setScanned(true);
  const handleReset = () => {
    setScanned(false);
    setManualCode("");
    setManualMode(false);
  };

  const handleAddToCart = () => {
    dispatch(
      addItem({ productId: MOCK_RESULT.productId, name: MOCK_RESULT.name, price: MOCK_RESULT.price })
    );
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.pageBg }}>
      <StatusBar barStyle="light-content" backgroundColor={C.pageBg} />

      {/* ── TOP BAR ─────────────────────────────────────────────────── */}
      <View
        style={{
          paddingTop: 56,
          paddingHorizontal: 20,
          paddingBottom: 16,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Back */}
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => ({
            width: 42,
            height: 42,
            borderRadius: 14,
            backgroundColor: C.surface,
            borderWidth: 1,
            borderColor: C.surfaceBorder,
            alignItems: "center",
            justifyContent: "center",
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <ChevronLeft size={20} color={C.textPrimary} strokeWidth={2.2} />
        </Pressable>

        {/* Title */}
        <View style={{ alignItems: "center" }}>
          <Text
            style={{
              fontSize: 10,
              fontWeight: "700",
              color: C.textMuted,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 3,
            }}
          >
            Kasir
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "800",
              color: C.textPrimary,
              letterSpacing: -0.3,
            }}
          >
            Barcode Scanner
          </Text>
        </View>

        {/* Cart badge */}
        <Pressable
          onPress={() => router.push("/(cashier)/checkout")}
          style={{
            width: 42,
            height: 42,
            borderRadius: 14,
            backgroundColor: C.blueSoft,
            borderWidth: 1,
            borderColor: C.blueBorder,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ShoppingBag size={18} color={C.blue} strokeWidth={2.2} />
          {cartCount > 0 && (
            <View
              style={{
                position: "absolute",
                top: 7,
                right: 7,
                width: 8,
                height: 8,
                borderRadius: 99,
                backgroundColor: C.blue,
                borderWidth: 1.5,
                borderColor: C.pageBg,
              }}
            />
          )}
        </Pressable>
      </View>

      {/* ── SCANNER VIEWPORT ────────────────────────────────────────── */}
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: 32,
        }}
      >
        {!scanned ? (
          <>
            {/* Dimmed overlay hint */}
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: C.textMuted,
                letterSpacing: 0.4,
                marginBottom: 32,
                textAlign: "center",
              }}
            >
              Posisikan barcode dalam bingkai
            </Text>

            {/* Scanner Frame */}
            <Pressable onPress={handleSimulateScan}>
              <View
                style={{
                  width: 280,
                  height: 280,
                  position: "relative",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* ── Corner brackets ── */}
                {[
                  { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 20 },
                  { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 20 },
                  { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 20 },
                  { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 20 },
                ].map((style, i) => (
                  <View
                    key={i}
                    style={[
                      {
                        position: "absolute",
                        width: 44,
                        height: 44,
                        borderColor: C.scannerCorner,
                      },
                      style,
                    ]}
                  />
                ))}

                {/* ── Scan line ── */}
                <View
                  style={{
                    width: "80%",
                    height: 2,
                    backgroundColor: C.scanLine,
                    borderRadius: 99,
                    shadowColor: C.scanLine,
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.9,
                    shadowRadius: 8,
                    elevation: 8,
                  }}
                />

                {/* ── Center icon ── */}
                <View
                  style={{
                    position: "absolute",
                    width: 60,
                    height: 60,
                    borderRadius: 18,
                    backgroundColor: C.blueSoft,
                    borderWidth: 1,
                    borderColor: C.blueBorder,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ScanLine size={26} color={C.blue} strokeWidth={2} />
                </View>
              </View>
            </Pressable>

            {/* Tap to simulate label */}
            <Text
              style={{
                marginTop: 28,
                fontSize: 11,
                fontWeight: "600",
                color: C.textMuted,
                letterSpacing: 0.3,
                textAlign: "center",
              }}
            >
              Ketuk bingkai untuk simulasi scan
            </Text>
          </>
        ) : (
          /* ── SCAN RESULT CARD ── */
          <View
            style={{
              width: "100%",
              backgroundColor: C.surface,
              borderRadius: 28,
              borderWidth: 1,
              borderColor: C.surfaceBorder,
              overflow: "hidden",
            }}
          >
            {/* Green top strip */}
            <View style={{ height: 3, backgroundColor: C.green, opacity: 0.8 }} />

            <View style={{ padding: 20 }}>
              {/* Status */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: C.greenSoft,
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: C.greenBorder,
                  paddingHorizontal: 13,
                  paddingVertical: 9,
                  marginBottom: 18,
                }}
              >
                <CheckCircle size={14} color={C.green} strokeWidth={2.2} />
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "700",
                    color: C.green,
                    letterSpacing: 0.2,
                  }}
                >
                  Produk ditemukan
                </Text>
              </View>

              {/* Product info */}
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "800",
                  color: C.textPrimary,
                  letterSpacing: -0.4,
                  marginBottom: 4,
                }}
              >
                {MOCK_RESULT.name}
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "500",
                  color: C.textMuted,
                  letterSpacing: 0.4,
                  marginBottom: 18,
                }}
              >
                {MOCK_RESULT.sku}
              </Text>

              {/* Price + stock row */}
              <View style={{ flexDirection: "row", gap: 10, marginBottom: 20 }}>
                <View
                  style={{
                    flex: 1,
                    backgroundColor: C.surfaceStrong,
                    borderRadius: 14,
                    paddingVertical: 12,
                    paddingHorizontal: 14,
                    borderWidth: 1,
                    borderColor: C.surfaceBorder,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 9,
                      fontWeight: "700",
                      color: C.textMuted,
                      letterSpacing: 1.3,
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    Harga
                  </Text>
                  <Text
                    style={{
                      fontSize: 17,
                      fontWeight: "800",
                      color: C.blue,
                      letterSpacing: -0.3,
                    }}
                  >
                    Rp {MOCK_RESULT.price.toLocaleString("id-ID")}
                  </Text>
                </View>

                <View
                  style={{
                    flex: 1,
                    backgroundColor: C.surfaceStrong,
                    borderRadius: 14,
                    paddingVertical: 12,
                    paddingHorizontal: 14,
                    borderWidth: 1,
                    borderColor: C.surfaceBorder,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 9,
                      fontWeight: "700",
                      color: C.textMuted,
                      letterSpacing: 1.3,
                      textTransform: "uppercase",
                      marginBottom: 4,
                    }}
                  >
                    Stok
                  </Text>
                  <Text
                    style={{
                      fontSize: 17,
                      fontWeight: "800",
                      color: MOCK_RESULT.stock > 5 ? C.green : C.amber,
                      letterSpacing: -0.3,
                    }}
                  >
                    {MOCK_RESULT.stock} pcs
                  </Text>
                </View>
              </View>

              {/* CTA buttons */}
              <View style={{ flexDirection: "row", gap: 10 }}>
                <Pressable
                  onPress={handleReset}
                  style={({ pressed }) => ({
                    flex: 1,
                    paddingVertical: 14,
                    borderRadius: 14,
                    backgroundColor: C.surfaceStrong,
                    borderWidth: 1,
                    borderColor: C.surfaceBorder,
                    alignItems: "center",
                    opacity: pressed ? 0.75 : 1,
                  })}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "700",
                      color: C.textSecondary,
                    }}
                  >
                    Scan Ulang
                  </Text>
                </Pressable>

                <Pressable
                  onPress={handleAddToCart}
                  style={({ pressed }) => ({
                    flex: 2,
                    paddingVertical: 14,
                    borderRadius: 14,
                    backgroundColor: C.blue,
                    alignItems: "center",
                    opacity: pressed ? 0.85 : 1,
                    shadowColor: C.blueGlow,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.6,
                    shadowRadius: 12,
                    elevation: 6,
                  })}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "800",
                      color: "#FFFFFF",
                      letterSpacing: 0.2,
                    }}
                  >
                    Tambah ke Keranjang
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      </View>

      {/* ── MANUAL INPUT ────────────────────────────────────────────── */}
      {!scanned && (
        <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
          {manualMode ? (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: C.surface,
                borderRadius: 16,
                borderWidth: 1,
                borderColor: C.surfaceBorder,
                paddingHorizontal: 14,
                paddingVertical: 13,
                gap: 10,
              }}
            >
              <Search size={16} color={C.textMuted} strokeWidth={2} />
              <TextInput
                value={manualCode}
                onChangeText={setManualCode}
                placeholder="Ketik kode barcode manual..."
                placeholderTextColor={C.textMuted}
                keyboardType="default"
                style={{
                  flex: 1,
                  fontSize: 14,
                  fontWeight: "500",
                  color: C.textPrimary,
                  padding: 0,
                  letterSpacing: -0.1,
                }}
              />
              <Pressable onPress={() => setManualMode(false)}>
                <X size={16} color={C.textMuted} strokeWidth={2} />
              </Pressable>
            </View>
          ) : (
            <Pressable
              onPress={() => setManualMode(true)}
              style={({ pressed }) => ({
                alignItems: "center",
                paddingVertical: 13,
                opacity: pressed ? 0.7 : 1,
              })}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "600",
                  color: C.textMuted,
                  letterSpacing: 0.2,
                }}
              >
                Input kode manual
              </Text>
            </Pressable>
          )}
        </View>
      )}

      {/* ── BOTTOM CONTROLS ─────────────────────────────────────────── */}
      {!scanned && (
        <View
          style={{
            paddingHorizontal: 20,
            paddingBottom: 40,
            flexDirection: "row",
            justifyContent: "center",
            gap: 20,
          }}
        >
          {/* Torch toggle */}
          <Pressable
            onPress={() => setTorch((v) => !v)}
            style={({ pressed }) => ({
              width: 64,
              height: 64,
              borderRadius: 22,
              backgroundColor: torch ? C.amberSoft : C.surface,
              borderWidth: 1,
              borderColor: torch ? C.amberBorder : C.surfaceBorder,
              alignItems: "center",
              justifyContent: "center",
              opacity: pressed ? 0.75 : 1,
            })}
          >
            {torch ? (
              <Zap size={24} color={C.amber} strokeWidth={2.2} />
            ) : (
              <ZapOff size={24} color={C.textMuted} strokeWidth={2.2} />
            )}
          </Pressable>

          {/* Close / cancel */}
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => ({
              width: 64,
              height: 64,
              borderRadius: 22,
              backgroundColor: C.redSoft,
              borderWidth: 1,
              borderColor: C.redBorder,
              alignItems: "center",
              justifyContent: "center",
              opacity: pressed ? 0.75 : 1,
            })}
          >
            <X size={24} color={C.red} strokeWidth={2.2} />
          </Pressable>
        </View>
      )}
    </View>
  );
}