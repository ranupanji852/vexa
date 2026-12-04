import React from 'react';
import { Link } from '../lib/router';
import { HOME_DATA } from '../data/homeData';
import { VexaImage } from './VexaImage';

const FOOTER_PAYMENTS = [
  { alt: 'ShopeePay', src: 'https://vexagame.com/payment-shopee.webp' },
  { alt: 'BCA', src: 'https://vexagame.com/payment-bca.webp' },
  { alt: 'BNI', src: 'https://vexagame.com/payment-bni.webp' },
  { alt: 'PermataBank', src: 'https://vexagame.com/payment-permatabank.webp' },
  { alt: 'LinkAja', src: 'https://vexagame.com/payment-linkaja.webp' },
  { alt: 'DANA', src: 'https://vexagame.com/payment-dana.webp' },
  { alt: 'QRIS', src: 'https://vexagame.com/payment-qris.webp' },
  { alt: 'BRI', src: 'https://vexagame.com/payment-bri.webp' },
  { alt: 'Alfamart', src: 'https://vexagame.com/payment-alfamart.webp' },
  { alt: 'Mandiri', src: 'https://vexagame.com/payment-mandiri.webp' },
];

export function Footer({ descriptionHtml }: { descriptionHtml?: string }) {
  return (
    <footer className="mt-12">
      <VexaImage
        src="https://vexagame.com/vexagame-footer-bg.webp"
        alt="VexaGame Footer Banner"
        className="w-full min-h-20 lg:min-h-64 h-auto object-cover"
      />
      <div className="bg-[#1B0209]">
        <div className="container relative z-10 mx-auto w-full max-w-screen-2xl overflow-hidden px-4 md:px-8 2xl:px-6 py-12">
          {/* Deskripsi SEO Resmi */}
          <div className="lg:max-w-3xl xl:max-w-5xl mx-auto text-sm leading-7 text-white/80 vexa-rich-text border-b border-white/10 pb-10">
            <div
              dangerouslySetInnerHTML={{
                __html: descriptionHtml || HOME_DATA.homeFooterDesc,
              }}
            />
          </div>

          <div className="mt-12 flex flex-col lg:flex-row gap-12 justify-between">
            {/* Brand & Legalitas Komdigi / PSE */}
            <div className="flex flex-col items-center lg:items-start gap-4 lg:max-w-xs">
              <VexaImage
                src="https://vexagame.com/vexagame-logo.webp"
                alt="VexaGame Logo"
                className="h-9 w-auto object-contain"
              />
              <p className="font-bold text-base sm:text-lg text-center lg:text-left leading-7">
                PT VEXA DIGITAL SOLUTIONS
              </p>
              <div className="flex gap-4 items-center justify-center lg:justify-start mt-1">
                <VexaImage
                  src="https://vexagame.com/_next/static/media/komdigi.1x_mknjugzn5_.png"
                  alt="Komdigi Logo"
                  fallbackLabel="KOMDIGI"
                  className="h-14 w-auto object-contain"
                />
                <VexaImage
                  src="https://vexagame.com/_next/static/media/pse.1handi_10yulk.png"
                  alt="PSE Logo"
                  fallbackLabel="PSE Terdaftar"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-xs text-center lg:text-left mt-2 max-w-[280px] leading-relaxed text-white/75">
                VexaGame terdaftar dan diawasi oleh Komdigi &amp; Penyelenggara Sistem Elektronik (PSE).
              </p>
            </div>

            {/* Metode Pembayaran & Navigasi */}
            <div className="flex flex-col gap-10 flex-1">
              <div>
                <p className="text-xl sm:text-2xl font-semibold leading-8">Metode Pembayaran</p>
                <div className="mt-4 flex gap-2 flex-wrap">
                  {FOOTER_PAYMENTS.map((p) => (
                    <VexaImage
                      key={p.alt}
                      src={p.src}
                      alt={`Payment ${p.alt}`}
                      fallbackLabel={p.alt}
                      className="h-8 w-[82px] object-contain rounded bg-white/95 p-0.5"
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
                <div className="flex flex-col gap-3">
                  <p className="font-semibold text-lg">Menu</p>
                  <ul className="flex flex-col gap-2.5 text-sm text-white/80">
                    <li>
                      <Link href="/" className="hover:text-[#EC1F3E] transition-colors">
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link href="/produk" className="hover:text-[#EC1F3E] transition-colors">
                        Produk
                      </Link>
                    </li>
                    <li>
                      <Link href="/order" className="hover:text-[#EC1F3E] transition-colors">
                        Cek Pesanan
                      </Link>
                    </li>
                    <li>
                      <Link href="/beli-akun/mobile-legends" className="hover:text-[#EC1F3E] transition-colors">
                        Beli Akun
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <p className="font-semibold text-lg">Kontak Kami</p>
                  <ul className="flex flex-col gap-2.5 text-sm text-white/80">
                    <li>
                      <a href="mailto:support@vexagame.com" className="hover:text-[#EC1F3E] transition-colors">
                        support@vexagame.com
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://wa.me/6285385104907"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#EC1F3E] transition-colors"
                      >
                        WhatsApp CS 24/7
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://t.me/vexagame"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#EC1F3E] transition-colors"
                      >
                        Telegram
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <p className="font-semibold text-lg">Informasi</p>
                  <ul className="flex flex-col gap-2.5 text-sm text-white/80">
                    <li>
                      <Link href="/page/tentang-kami" className="hover:text-[#EC1F3E] transition-colors">
                        Tentang Kami
                      </Link>
                    </li>
                    <li>
                      <Link href="/page/syarat-dan-ketentuan" className="hover:text-[#EC1F3E] transition-colors">
                        Syarat &amp; Ketentuan
                      </Link>
                    </li>
                    <li>
                      <Link href="/page/kebijakan-privasi" className="hover:text-[#EC1F3E] transition-colors">
                        Kebijakan Privasi
                      </Link>
                    </li>
                    <li>
                      <Link href="/blog" className="hover:text-[#EC1F3E] transition-colors">
                        Blog &amp; Artikel
                      </Link>
                    </li>
                    <li>
                      <Link href="/reseller" className="hover:text-[#EC1F3E] transition-colors">
                        Program Reseller
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <p className="font-semibold text-lg">Sosial Media</p>
                  <ul className="flex flex-col gap-2.5 text-sm text-white/80">
                    <li>
                      <a
                        href="https://www.instagram.com/vexagame/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#EC1F3E] transition-colors"
                      >
                        Instagram
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.tiktok.com/@vexagame"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#EC1F3E] transition-colors"
                      >
                        TikTok
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.youtube.com/@vexagame"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#EC1F3E] transition-colors"
                      >
                        YouTube
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 text-center text-xs text-white/60">
            &copy; 2026 PT VEXA DIGITAL SOLUTIONS · Vexa Game - Top Up Game, Jual Beli Akun, Joki Termurah &amp; Bergaransi
          </div>
        </div>
      </div>
    </footer>
  );
}
