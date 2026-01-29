import type { Metadata } from 'next';
import '@/styles/globals.css';
import { I18nProvider } from '@/lib/i18n/context';

export const metadata: Metadata = {
  title: '万象归盘 · ConvergeTrade',
  description: '拍下你的交易桌面，观象师为你堪舆环境中的气运格局，给出可立即执行的风水调整建议',
  keywords: ['交易风水', '环境堪舆', '归盘', '交易心理', '五行调和', 'trading feng shui', 'desk analysis'],
  authors: [{ name: 'ConvergeTrade' }],
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect fill="%230a0a0b" width="32" height="32" rx="4"/><text x="16" y="24" font-size="20" fill="%23c9a962" text-anchor="middle">卦</text></svg>',
  },
  openGraph: {
    title: '万象归盘 · ConvergeTrade',
    description: '拍下你的交易桌面，观象师帮你看见环境中的「内耗之象」',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '万象归盘 · ConvergeTrade',
    description: '拍下你的交易桌面，观象师帮你看见环境中的「内耗之象」',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="text-text-primary min-h-screen antialiased">
        <I18nProvider>
          <main className="min-h-screen">
            {children}
          </main>
        </I18nProvider>
      </body>
    </html>
  );
}
