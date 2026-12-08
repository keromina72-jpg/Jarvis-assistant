import type { Metadata, Viewport } from 'next';
import './globals.css';
import RegisterSW from './register-sw';

export const metadata: Metadata = {
  title: 'JARVIS',
  description: 'مساعدك الشخصي الذكي',
  applicationName: 'JARVIS',
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'JARVIS' },
  icons: { icon: '/icon.svg', apple: '/icon.svg' }
};
export const viewport: Viewport = { themeColor: '#080d18', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body><RegisterSW />{children}</body></html>;
}
