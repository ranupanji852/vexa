import fullCatalogRaw from './fullCatalog.json';
import allAccountsRaw from './allAccounts.json';
import akunPagesMetaRaw from './akunPagesMeta.json';
import { TOPUP_DATA } from './topupData';
import { HOME_DATA } from './homeData';
import type { FaqItem } from '../components/FaqAccordion';

export interface CatalogInputOption {
  text: string;
  value: string;
}

export interface CatalogInputField {
  name: string;
  type: 'number' | 'text' | 'password' | 'option' | string;
  label: string;
  placeholder: string;
  data?: CatalogInputOption[];
}

export interface CatalogVariantChild {
  id?: number;
  name: string;
  slug: string;
  picture_url: string;
}

export interface CatalogItem {
  id: number;
  name: string;
  code: string;
  original_price: number;
  discount_price: number;
  discount_percentage: number;
  total_price: number;
  category_id: number;
  category_name: string;
  icon_url: string | null;
  description: string;
}

interface RawCatalogFaq {
  q?: string;
  a?: string;
  question?: string;
  answerHtml?: string;
}

interface RawCatalogProduct {
  id: number;
  name: string;
  slug: string;
  sub_title: string | null;
  category_slug: string;
  category_name: string;
  picture_url: string;
  cover_url: string | null;
  rating: string | number;
  order_count: string | number;
  description_public: string;
  input_format: CatalogInputField[];
  children: CatalogVariantChild[];
  categories: { id: number; name: string }[];
  items: CatalogItem[];
  faqs: RawCatalogFaq[];
  footerHtml: string;
}

export interface CatalogProduct extends Omit<RawCatalogProduct, 'faqs'> {
  faqs: readonly FaqItem[];
}

export type AccountGameKey =
  | 'mobile-legends'
  | 'free-fire'
  | 'e-football'
  | 'roblox'
  | 'point-blank'
  | 'pubg-mobile';

export interface AccountListingRecord {
  code: string;
  slug: string;
  title: string;
  total_price: string;
  total_price_raw: number;
  original_price: string;
  discount_percentage: number;
  picture_url: string;
  picture: { url: string }[];
  meta_data: {
    winrate?: string | null;
    max_rank?: string | null;
    hero_count?: string | null;
    skin_count?: string | null;
    collector?: string | null;
  };
  description: string;
  tag?: { name: string; slug: string }[];
  status: string;
}

const fullCatalog = fullCatalogRaw as unknown as Record<string, RawCatalogProduct>;
const allAccounts = allAccountsRaw as unknown as Record<AccountGameKey, AccountListingRecord[]>;

export function resolveProductHref(slug: string): string {
  if (slug === 'mobile-legends-akun') return '/beli-akun/mobile-legends';
  if (slug === 'free-fire-akun') return '/beli-akun/free-fire';
  if (slug === 'e-football-akun') return '/beli-akun/e-football';
  if (slug === 'roblox-akun') return '/beli-akun/roblox';
  if (slug === 'point-blank-akun') return '/beli-akun/point-blank';
  if (slug === 'pubg-mobile-akun') return '/beli-akun/pubg-mobile';
  return `/topup/${slug}`;
}

function normalizeFaqs(rawFaqs: RawCatalogFaq[], fallback: readonly FaqItem[]): readonly FaqItem[] {
  if (!rawFaqs || rawFaqs.length === 0) return fallback;
  return rawFaqs.map((f, idx) => ({
    id: idx + 1,
    question: f.question || f.q || 'Pertanyaan Umum',
    answerHtml: f.answerHtml || f.a || '',
  }));
}

export function getCatalogProduct(slug: string): CatalogProduct | null {
  const entry = fullCatalog[slug];
  if (!entry) return null;

  if (slug === 'mobile-legends') {
    return {
      ...entry,
      faqs: normalizeFaqs(entry.faqs, TOPUP_DATA.ml.faqs),
      footerHtml: entry.footerHtml || TOPUP_DATA.ml.footerHtml,
    };
  }

  if (slug === 'free-fire') {
    return {
      ...entry,
      faqs: normalizeFaqs(entry.faqs, TOPUP_DATA.ff.faqs),
      footerHtml: entry.footerHtml || TOPUP_DATA.ff.footerHtml,
    };
  }

  return {
    ...entry,
    faqs: normalizeFaqs(entry.faqs, HOME_DATA.homeFaqs),
    footerHtml: entry.footerHtml || HOME_DATA.homeFooterDesc,
  };
}

export function getAllCatalogProducts(): RawCatalogProduct[] {
  return Object.values(fullCatalog);
}

export function getAccountsByGame(game: AccountGameKey): AccountListingRecord[] {
  return allAccounts[game] || [];
}

export function getAccountBySlug(
  game: AccountGameKey,
  accountSlug: string
): AccountListingRecord | null {
  const list = getAccountsByGame(game);
  return (
    list.find((a) => a.slug === accountSlug || a.code.toLowerCase() === accountSlug.toLowerCase()) ||
    null
  );
}

export interface AccountPageMeta {
  h1: string;
  desc: string;
  cover: string;
  faqs: readonly FaqItem[];
  footerHtml: string;
  productGuideHtml?: string;
}

const akunPagesMeta = akunPagesMetaRaw as unknown as Record<AccountGameKey, AccountPageMeta>;

export function getAccountPageMeta(game: AccountGameKey): AccountPageMeta {
  const entry = akunPagesMeta[game] || akunPagesMeta['mobile-legends'];
  return {
    ...entry,
    h1:
      game === 'free-fire'
        ? 'Jual Beli Akun Free Fire Murah, Aman & Terpercaya'
        : entry.h1,
  };
}
