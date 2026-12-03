import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Providers } from '@/components/providers/Providers';
import { AuthGate } from '@/components/auth/AuthGate';
import { SignOutButton } from '@/components/auth/SignOutButton';
import './globals.css';

export const metadata: Metadata = {
  title: 'Broadway Planner',
  description: 'Planificá tus shows de Broadway',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'BWay Planner' },
};

export const viewport: Viewport = {
  themeColor: '#DC2626',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Providers>
          <AuthGate>
          <header className="border-b border-border bg-surface sticky top-0 z-10">
            <nav className="max-w-5xl mx-auto px-4 h-14 flex items-center gap-6">
              <Link href="/" className="font-semibold text-foreground tracking-tight">
                🎭 Broadway Planner
              </Link>
              <Link href="/" className="text-sm text-muted hover:text-foreground transition-colors">
                Calendario
              </Link>
              <Link href="/shows" className="text-sm text-muted hover:text-foreground transition-colors">
                Shows
              </Link>
              <SignOutButton />
            </nav>
          </header>
          <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
          </AuthGate>
        </Providers>
      </body>
    </html>
  );
}
