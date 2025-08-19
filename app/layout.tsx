import './globals.css';
import type { Metadata, Viewport } from 'next';
import Navbar from '@/components/Navbar';
import { LoadingProvider } from '@/components/LoadingOverlay';

export const metadata: Metadata = {
  title: 'NTK vs TVK - Compared',
  description: 'Compare NTK and TVK by issues, protests, press meets and conferences. Decide for yourself from facts and data.',
  applicationName: 'NTK vs TVK'
};

// Export viewport and themeColor separately (per Next.js guidance)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LoadingProvider>
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-6">
            <p className="mb-4 text-sm text-gray-600">
              All data is from November 1, 2024. In every chart, "lifetime" refers to the period starting on November 1 to show a fair comparison.
            </p>
            {children}
          </main>
        </LoadingProvider>
      </body>
    </html>
  );
}
