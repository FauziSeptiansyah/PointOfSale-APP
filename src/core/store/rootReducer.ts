import { combineReducers } from '@reduxjs/toolkit';

import authReducer from './slices/auth.slice';
import cartReducer from './slices/cart.slice';

export const rootReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
});

export type RootReducerState = ReturnType<typeof rootReducer>;
