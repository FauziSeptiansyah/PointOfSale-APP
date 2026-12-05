import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { clearSession, getSession, setSession } from '@/src/core/services/secure-storage';
import type { AuthState, User } from '@/src/core/types/auth.types';

// Sementara belum ada backend: kredensial demo untuk masing-masing role.
// Ganti dengan pemanggilan API sungguhan begitu backend auth sudah tersedia.
const DEMO_USERS: (User & { password: string })[] = [
  {
    id: 'demo-admin',
    name: 'Super Admin',
    email: 'admin@possystem.app',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 'demo-owner',
    name: 'Pemilik Toko',
    email: 'owner@possystem.app',
    password: 'owner123',
    role: 'owner',
  },
  {
    id: 'demo-cashier',
    name: 'Budi Setiawan',
    email: 'cashier@possystem.app',
    password: 'cashier123',
    role: 'cashier',
  },
];

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,
};

export const loginThunk = createAsyncThunk<User, { email: string; password: string }>(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    const match = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!match) {
      return rejectWithValue('Email atau kata sandi salah');
    }

    const { password: _password, ...user } = match;
    await setSession(user);
    return user;
  }
);

export const restoreSessionThunk = createAsyncThunk<User | null>(
  'auth/restoreSession',
  async () => {
    return getSession();
  }
);

export const logoutThunk = createAsyncThunk<void>('auth/logout', async () => {
  await clearSession();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) ?? 'Gagal masuk';
      })
      .addCase(restoreSessionThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(restoreSessionThunk.fulfilled, (state, action: PayloadAction<User | null>) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = Boolean(action.payload);
      })
      .addCase(restoreSessionThunk.rejected, (state) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export default authSlice.reducer;
