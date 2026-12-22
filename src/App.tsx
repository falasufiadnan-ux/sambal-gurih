import { useEffect, useState } from 'react';
import { Layout, RouteKey } from './components/Layout';
import { BerandaPage } from './pages/BerandaPage';
import { ProdukPage } from './pages/ProdukPage';
import { ResepPage } from './pages/ResepPage';
import { DetailResepPage } from './pages/DetailResepPage';
import { TanyaEnyoyPage } from './pages/TanyaEnyoyPage';
import { RakAksaraPage } from './pages/RakAksaraPage';
import { GabungPage } from './pages/GabungPage';
import { TentangPage } from './pages/TentangPage';

interface ParsedRoute {
  key: RouteKey;
  recipeSlug?: string;
  recipeQuery?: string;
}

function parseHash(rawHash: string): ParsedRoute {
  const cleaned = rawHash.replace(/^#/, '');
  if (!cleaned || cleaned === 'beranda') {
    return { key: 'beranda' };
  }

  const [pathPart, queryPart] = cleaned.split('?');

  if (pathPart.startsWith('resep/')) {
    return {
      key: 'resep',
      recipeSlug: pathPart.slice('resep/'.length),
    };
  }

  if (pathPart === 'resep') {
    const params = queryPart ? new URLSearchParams(queryPart) : null;
    const varian = params?.get('varian') ?? '';
    return {
      key: 'resep',
      recipeQuery: varian,
    };
  }

  if (pathPart === 'produk') return { key: 'produk' };
  if (pathPart === 'tanya-enyoy') return { key: 'tanya-enyoy' };
  if (pathPart === 'rak-aksara') return { key: 'rak-aksara' };
  if (pathPart === 'gabung') return { key: 'gabung' };
  if (pathPart === 'tentang') return { key: 'tentang' };

  return { key: 'beranda' };
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    typeof window !== 'undefined' ? parseHash(window.location.hash) : { key: 'beranda' }
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const renderPage = () => {
    if (route.key === 'resep' && route.recipeSlug) {
      return <DetailResepPage slug={route.recipeSlug} />;
    }
    if (route.key === 'resep') {
      return <ResepPage initialQuery={route.recipeQuery} />;
    }
    if (route.key === 'produk') return <ProdukPage />;
    if (route.key === 'tanya-enyoy') return <TanyaEnyoyPage />;
    if (route.key === 'rak-aksara') return <RakAksaraPage />;
    if (route.key === 'gabung') return <GabungPage />;
    if (route.key === 'tentang') return <TentangPage />;
    return <BerandaPage />;
  };

  return <Layout activeRoute={route.key}>{renderPage()}</Layout>;
}
