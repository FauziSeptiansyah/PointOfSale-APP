import { Provider } from 'react-redux';
import { store } from '../store'; // Cek path-nya bener gak ke store lu

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}