# POS Mobile App

Aplikasi mobile Point of Sale (Expo + React Native + expo-router) untuk 3 role: **Admin** (monitoring), **Owner** (analitik bisnis & retensi pelanggan), dan **Kasir** (transaksi POS harian).

Bagian dari sistem POS yang terdiri dari 3 aplikasi — lihat [`../README-acc.md`](../README-acc.md) untuk daftar akun demo di semua aplikasi.

## Stack

- Expo + React Native, routing via `expo-router` (file-based, dikelompokkan per role: `(admin)`, `(owner)`, `(cashier)`, `(auth)`)
- Redux Toolkit untuk state (auth, cart)
- NativeWind (Tailwind untuk RN) + inline style, tema warna terpusat di `src/shared/theme/colors.ts`
- Data masih mock (in-memory, belum ada backend) — lihat `src/core/store/slices/auth.slice.ts` untuk kredensial demo

## Menjalankan

```bash
npm install
npx expo start
```

Buka di Android emulator, iOS simulator, Expo Go, atau browser (`npx expo start --web`).

## Struktur

- `app/` — routing (satu folder per role, layout masing-masing punya `RoleGuard`)
- `src/core/` — Redux store, tipe, konfigurasi routing, provider
- `src/shared/` — komponen UI/layout yang dipakai lintas role, tema warna, utilitas

## Catatan

- `tsc --noEmit` di repo ini menghasilkan banyak false-positive (isu resolusi tipe expo-router/React 19 yang sudah ada sejak awal proyek, bukan bug kode). Gunakan `npx eslint .` dan `npx expo export --platform web` sebagai gerbang kebenaran, bukan `tsc`.
