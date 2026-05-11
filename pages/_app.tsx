import type { AppProps } from 'next/app';
import { FiltersProvider } from '../frontend/context/FiltersContext';
import '../frontend/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <FiltersProvider>
      <Component {...pageProps} />
    </FiltersProvider>
  );
}
