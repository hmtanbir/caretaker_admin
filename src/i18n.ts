import { getRequestConfig } from 'next-intl/server';

// Supported locales
export const locales = ['en', 'bn'] as const;
export type Locale = (typeof locales)[number];

// Type guard to narrow unknown string to Locale
function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && locales.includes(value as Locale);
}

// Export getRequestConfig for next-intl
export default getRequestConfig(async ({ requestLocale }) => {
  // 3a. Await requestLocale if it's a Promise
  const locale = await requestLocale;

  // 3b. Validate locale
  if (!isLocale(locale)) {
    // We cannot use notFound() in RootLayout; throw error instead
    throw new Error(`Invalid locale: ${locale}`);
  }

  // 3c. Load messages dynamically
  const messages: Record<string, string> = (await import(`../messages/${locale}.json`)).default;

  return {
    locale, // strongly typed as 'en' | 'bn'
    messages, // message translations
  };
});
