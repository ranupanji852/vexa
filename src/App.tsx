import React from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';
import { HomePage } from './pages/HomePage';
import { TopUpPage } from './pages/TopUpPage';
import { BeliAkunPage } from './pages/BeliAkunPage';
import { AccountDetailPage } from './pages/AccountDetailPage';
import { ProdukPage } from './pages/ProdukPage';
import { OrderPage } from './pages/OrderPage';
import { BlogPage } from './pages/BlogPage';
import { InfoPage } from './pages/InfoPage';
import { ErrorPage, NotFoundPage } from './pages/StatusPages';
import { AccountGameKey, getAccountPageMeta, getCatalogProduct } from './data/catalog';

class VexaErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorPage
          onRetry={() => {
            this.setState({ hasError: false });
            window.location.href = '/';
          }}
        />
      );
    }
    return this.props.children;
  }
}

const VALID_AKUN_GAMES: AccountGameKey[] = [
  'mobile-legends',
  'free-fire',
  'e-football',
  'roblox',
  'point-blank',
  'pubg-mobile',
];

function AppShell() {
  const { pathname } = useRouter();

  let pageContent: React.ReactNode = <NotFoundPage />;
  let footerDesc: string | undefined = undefined;

  if (pathname === '/' || pathname === '') {
    pageContent = <HomePage />;
  } else if (pathname === '/produk' || pathname === '/produk/') {
    pageContent = <ProdukPage />;
  } else if (pathname === '/order' || pathname === '/order/') {
    pageContent = <OrderPage />;
  } else if (pathname === '/blog' || pathname === '/blog/') {
    pageContent = <BlogPage />;
  } else if (pathname.startsWith('/blog/')) {
    const articleSlug = pathname.replace('/blog/', '').replace(/\/$/, '');
    pageContent = <BlogPage articleSlug={articleSlug} />;
  } else if (pathname.startsWith('/topup/') || pathname.startsWith('/joki/')) {
    const slug = pathname.replace(/^\/(topup|joki)\//, '').replace(/\/$/, '');
    pageContent = <TopUpPage slug={slug} />;
    footerDesc = getCatalogProduct(slug)?.footerHtml || undefined;
  } else if (pathname === '/beli-akun' || pathname === '/akun') {
    pageContent = <BeliAkunPage game="mobile-legends" />;
    footerDesc = getAccountPageMeta('mobile-legends').footerHtml;
  } else if (pathname.startsWith('/beli-akun/')) {
    const parts = pathname.replace('/beli-akun/', '').replace(/\/$/, '').split('/');
    const gameParam = parts[0] as AccountGameKey;
    if (VALID_AKUN_GAMES.includes(gameParam)) {
      if (parts.length === 1) {
        pageContent = <BeliAkunPage game={gameParam} />;
        footerDesc = getAccountPageMeta(gameParam).footerHtml;
      } else {
        pageContent = <AccountDetailPage game={gameParam} accountSlug={parts.slice(1).join('/')} />;
        footerDesc = getAccountPageMeta(gameParam).footerHtml;
      }
    }
  } else if (pathname === '/page/tentang-kami') {
    pageContent = <InfoPage slug="tentang-kami" />;
  } else if (pathname === '/page/syarat-dan-ketentuan') {
    pageContent = <InfoPage slug="syarat-dan-ketentuan" />;
  } else if (pathname === '/page/kebijakan-privasi') {
    pageContent = <InfoPage slug="kebijakan-privasi" />;
  } else if (pathname === '/reseller') {
    pageContent = <InfoPage slug="reseller" />;
  } else if (pathname === '/affiliate') {
    pageContent = <InfoPage slug="affiliate" />;
  } else if (pathname === '/error') {
    pageContent = <ErrorPage />;
  } else {
    pageContent = <NotFoundPage />;
  }

  return (
    <div
      className="min-h-screen flex flex-col bg-[length:100%_auto] bg-repeat-y bg-top overflow-x-clip"
      style={{
        backgroundImage: 'url(https://vexagame.com/vexagame-bg.webp)',
        backgroundColor: '#0a0104',
      }}
    >
      <Header />
      <main className="flex-1">
        <VexaErrorBoundary>{pageContent}</VexaErrorBoundary>
      </main>
      <Footer descriptionHtml={footerDesc} />
      <FloatingContact />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
