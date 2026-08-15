import type { Metadata } from 'next';
import { BOARD, BOARD_KEY } from '@/lib/board';
import './base.css';
import './board-sam.css';
import './board-state-dot.css';
import './board-bidnet.css';
import './board-constructconnect.css';

export const metadata: Metadata = {
  title: BOARD.siteName,
  description: BOARD.tagline,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // All four board stylesheets ship on every deployment; the body class picks
  // one. Simpler than conditional CSS imports, and the cost is a few KB.
  return (
    <html lang="en">
      <body className={`board-${BOARD_KEY}`}>{children}</body>
    </html>
  );
}
