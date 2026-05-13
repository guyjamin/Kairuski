import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { AdminProvider } from '@/context/AdminContext';
import Modal from '@/components/Modal';
import Toast from '@/components/Toast';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata = {
  title: "The Kairu's Vault",
  description: 'Track your savings goals and expenses.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="bg-gradient-to-br from-gray-50 via-white to-emerald-50/40 min-h-screen text-gray-800 antialiased overflow-x-hidden">
        <AdminProvider>
          <AppProvider>
            <div id="app" className="max-w-2xl mx-auto pb-24">
              {children}
            </div>
            <Modal />
            <Toast />
          </AppProvider>
        </AdminProvider>
      </body>
    </html>
  );
}
