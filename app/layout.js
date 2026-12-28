import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/caveat/600.css';
import './globals.css';

export const metadata = {
  title: 'Chander Shekhar, full stack developer',
  description: 'Full stack developer in Jalandhar building fast, accessible web applications with React, Next.js and Node.js.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
