import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Menu,
  X,
  User,
  Home as HomeIcon,
  Box,
  BookOpen,
  UserCheck,
  ExternalLink,
} from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { getAllCatalogProducts, resolveProductHref } from '../data/catalog';
import { VexaImage } from './VexaImage';

export function Header() {
  const { pathname, navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const desktopSearchRef = useRef<HTMLDivElement>(null);

  const [userProfile, setUserProfile] = useState<{ name: string; email: string } | null>(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginName, setLoginName] = useState('');

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (desktopSearchRef.current && !desktopSearchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setProfileModalOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const allSearchProducts = useMemo(() => {
    return getAllCatalogProducts().map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      picture_url: p.picture_url,
      cat: p.category_name,
    }));
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allSearchProducts.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 8);
  }, [searchQuery, allSearchProducts]);

  const handleProductClick = (slug: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    setMobileMenuOpen(false);
    navigate(resolveProductHref(slug));
  };

  const handleProfileLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUserProfile({
      name: loginName.trim() || 'Gamer Vexa',
      email: loginEmail.trim() || 'gamer@vexagame.com',
    });
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 py-2 px-3 rounded-md text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
      active ? 'bg-[#0000003D] text-white' : 'text-white/90 hover:text-white hover:bg-[#00000024]'
    }`;

  return (
    <>
      <nav
        id="top-nav"
        className="sticky top-0 z-50 shrink-0 flex items-center h-[72px] lg:h-[90px]"
        style={{
          backgroundImage: 'linear-gradient(270deg, #66001C 0%, #4C0015 100%)',
        }}
      >
        <div className="container relative z-10 mx-auto w-full max-w-screen-2xl px-4 md:px-8 2xl:px-3 flex items-center justify-between gap-4">
          {/* Left: Logo + Search */}
          <div className="flex items-center gap-5 min-w-0">
            <Link href="/" className="shrink-0 flex items-center">
              <picture>
                <source
                  media="(min-width: 768px)"
                  srcSet="https://vexagame.com/vexagame-logo-animated.webp"
                />
                <VexaImage
                  src="https://vexagame.com/vexagame-logo.webp"
                  alt="VexaGame Logo"
                  className="w-[144px] sm:w-[176px] h-auto object-contain"
                />
              </picture>
            </Link>

            {/* Desktop Search */}
            <div
              ref={desktopSearchRef}
              className="relative hidden md:flex items-center bg-[#0000005C] rounded-md w-60 lg:w-64 xl:w-80"
            >
              <div className="flex items-center justify-center py-3 pl-3 pr-2">
                <Search className="w-4 h-4 text-[#7C7C7C]" />
              </div>
              <input
                type="search"
                id="nav-search-product"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder="Cari produk di sini"
                className="flex-grow bg-transparent pr-4 py-2.5 text-sm text-white placeholder:text-[#7C7C7C] focus:outline-none"
              />
              {searchOpen && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-[#1B0209] border-2 border-[#EC1F3E] rounded-xl shadow-2xl overflow-hidden z-50">
                  {searchResults.length > 0 ? (
                    <ul className="divide-y divide-white/10 max-h-80 overflow-y-auto">
                      {searchResults.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleProductClick(item.slug)}
                            className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-white/10 text-left transition-colors cursor-pointer"
                          >
                            <VexaImage
                              src={item.picture_url}
                              alt={item.name}
                              className="w-9 h-9 rounded-md object-cover shrink-0 border border-white/15"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                              <p className="text-xs text-white/60">{item.cat}</p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-3 text-xs text-white/70">
                      Produk &ldquo;{searchQuery}&rdquo; tidak ditemukan.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Controls (451px) */}
          <div className="flex items-center gap-x-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Cari produk"
              className="p-2 rounded-md bg-[#0000003D] text-white cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              aria-label="Login atau Profil"
              className="px-3 py-1.5 rounded-md text-xs font-semibold text-white cursor-pointer"
              style={{
                boxShadow: 'inset 0px 1.29px 0.64px #FFFFFF40, 0px 1.93px 19.29px #91071B',
                backgroundImage:
                  'linear-gradient(197.65deg, #E90F4C 12.4%, #EC1F3E 27.93%, #F3491B 68.56%, #F75A0E 90.07%)',
              }}
            >
              {userProfile ? userProfile.name : 'Login'}
            </button>
            <button
              type="button"
              aria-label="Open Menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-1.5 text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Desktop Navigation matching exact VexaGame nav links */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-2 xl:gap-4 text-sm">
              <li>
                <Link href="/" className={navLinkClass(pathname === '/')}>
                  {pathname === '/' && <HomeIcon className="w-4 h-4 text-[#F75A0E]" />}
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/produk"
                  className={navLinkClass(pathname === '/produk' || pathname.startsWith('/topup/'))}
                >
                  {(pathname === '/produk' || pathname.startsWith('/topup/')) && (
                    <Box className="w-4 h-4 text-[#F75A0E]" />
                  )}
                  <span>Produk</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/order"
                  className={navLinkClass(pathname === '/order')}
                >
                  <span>Cek Pesanan</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className={navLinkClass(pathname.startsWith('/blog'))}
                >
                  <span>Artikel</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/beli-akun/mobile-legends"
                  className={navLinkClass(pathname.startsWith('/beli-akun'))}
                >
                  {pathname.startsWith('/beli-akun') && (
                    <UserCheck className="w-4 h-4 text-[#F75A0E]" />
                  )}
                  <span>Beli Akun</span>
                </Link>
              </li>
              <li>
                <a
                  href="https://t.me/vexagame_cs?text=Min%20Vexa%20Mau%20Jual%20Akun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={navLinkClass(false)}
                >
                  <span>Jual Akun</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(true)}
                  className="px-4 py-2 cursor-pointer inline-flex shrink-0 text-sm gap-x-2 items-center font-semibold rounded-md text-white hover:brightness-110 transition-all"
                  style={{
                    boxShadow: 'inset 0px 1.29px 0.64px #FFFFFF40, 0px 1.93px 19.29px #91071B',
                    backgroundImage:
                      'linear-gradient(197.65deg, #E90F4C 12.4%, #EC1F3E 27.93%, #F3491B 68.56%, #F75A0E 90.07%)',
                  }}
                >
                  <User className="w-4 h-4 shrink-0" />
                  <span>{userProfile ? userProfile.name : 'Login'}</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </nav>

      {/* Mobile Search Bar Overlay */}
      {searchOpen && (
        <div className="md:hidden bg-[#1B0209] border-b border-[#EC1F3E]/60 px-4 py-3 sticky top-[72px] z-40">
          <div className="relative flex items-center bg-[#00000066] rounded-lg border border-white/15">
            <Search className="w-4 h-4 text-white/60 ml-3 shrink-0" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk di sini..."
              className="w-full bg-transparent px-3 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="px-3 text-xs text-white/70"
            >
              Tutup
            </button>
          </div>
          {searchQuery.trim().length > 0 && (
            <div className="mt-2 bg-[#140107] border border-white/15 rounded-lg max-h-64 overflow-y-auto divide-y divide-white/10">
              {searchResults.length > 0 ? (
                searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleProductClick(item.slug)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-white/10"
                  >
                    <VexaImage
                      src={item.picture_url}
                      alt={item.name}
                      className="w-8 h-8 rounded object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{item.name}</p>
                      <p className="text-[11px] text-white/60">{item.cat}</p>
                    </div>
                  </button>
                ))
              ) : (
                <p className="p-3 text-xs text-white/60">Tidak ada produk yang cocok.</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mobile Drawer Menu (451px optimized) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] z-40 bg-black/75 backdrop-blur-sm">
          <div className="bg-[#1B0209] border-b-2 border-[#EC1F3E] p-4 flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 font-semibold text-sm flex items-center gap-2.5"
            >
              <HomeIcon className="w-4 h-4 text-[#EC1F3E]" />
              <span>Home</span>
            </Link>
            <Link
              href="/topup/mobile-legends"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 font-semibold text-sm flex items-center justify-between"
            >
              <span>Top Up Mobile Legends</span>
              <span className="text-xs text-[#F75A0E]">Termurah</span>
            </Link>
            <Link
              href="/topup/free-fire"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 font-semibold text-sm flex items-center justify-between"
            >
              <span>Top Up Free Fire</span>
              <span className="text-xs text-[#F75A0E]">Diskon</span>
            </Link>
            <Link
              href="/beli-akun/mobile-legends"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 font-semibold text-sm flex items-center justify-between"
            >
              <span>Beli Akun Mobile Legends</span>
              <span className="text-xs text-emerald-400">Anti-HB</span>
            </Link>
            <a
              href="https://t.me/vexagame_cs?text=Min%20Vexa%20Mau%20Jual%20Akun"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 font-semibold text-sm flex items-center justify-between"
            >
              <span>Jual Akun</span>
              <ExternalLink className="w-4 h-4 text-white/60" />
            </a>
            <Link
              href="/produk"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 font-semibold text-sm flex items-center justify-between"
            >
              <span>Semua Produk</span>
              <span className="text-xs text-[#F75A0E]">Katalog</span>
            </Link>
            <Link
              href="/order"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 font-semibold text-sm text-left"
            >
              Cek Pesanan
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 font-semibold text-sm flex items-center gap-2.5"
            >
              <BookOpen className="w-4 h-4 text-[#EC1F3E]" />
              <span>Artikel &amp; Tips Gaming</span>
            </Link>
          </div>
        </div>
      )}

      {/* Login / Profil Member Modal */}
      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border-2 border-[#EC1F3E] bg-[#1B0209] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">
                {userProfile ? 'Profil Member VexaGame' : 'Masuk Akun VexaGame'}
              </h3>
              <button
                type="button"
                onClick={() => setProfileModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {userProfile ? (
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <p className="font-bold text-base">{userProfile.name}</p>
                  <p className="text-xs text-white/70">{userProfile.email}</p>
                  <p className="text-xs text-[#F75A0E] mt-2 font-semibold">
                    Status Member: Vexa Regular · Vexa Credits Rp 0
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setUserProfile(null)}
                  className="w-full py-2.5 rounded-lg border border-white/20 text-sm font-semibold hover:bg-white/10 cursor-pointer"
                >
                  Keluar Akun
                </button>
              </div>
            ) : (
              <form onSubmit={handleProfileLogin} className="space-y-3">
                <div>
                  <label className="block text-xs text-white/75 mb-1">Nama Tampilan</label>
                  <input
                    type="text"
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    placeholder="Masukkan nama Anda"
                    className="w-full rounded-lg bg-black/40 border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#EC1F3E]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/75 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="email@contoh.com"
                    className="w-full rounded-lg bg-black/40 border border-white/20 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#EC1F3E]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg vexa-btn-gradient font-semibold text-sm cursor-pointer hover:brightness-110"
                >
                  Masuk Sekarang
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
