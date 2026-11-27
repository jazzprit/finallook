import './globals.css';
import Navbar from './components/Navbar';
import DynamicFooter from './components/Footer';

export const metadata = {
  title: 'FINAL LOOK BARBERSHOP - Premium Haircuts & Shaves',
  description: 'Book your appointment online with top master barbers at Final Look Barbershop.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#F4EFE6] text-[#2C221E] flex flex-col min-h-screen font-sans">
        {/* Active Route Header Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Dynamic Database Powered Footer */}
        <DynamicFooter />
      </body>
    </html>
  );
}
