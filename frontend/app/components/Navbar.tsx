'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Services' },
    { href: '/masters', label: 'Barbers' },
    { href: '/reviews', label: 'Reviews' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#EFE8DC]/95 backdrop-blur-md border-b-2 border-[#D8CEBE] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#C87A1E] bg-[#1C1613] shadow-md shadow-[#C87A1E]/20 flex-shrink-0 p-0.5 group-hover:scale-105 transition-transform">
            <img src="/logo.png" alt="Final Look Logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <div>
            <span className="font-black text-lg text-[#2C221E] tracking-wider block leading-none">FINAL LOOK</span>
            <span className="text-[10px] text-[#C87A1E] font-black uppercase tracking-widest block mt-0.5">Barbershop</span>
          </div>
        </Link>

        {/* Navigation Links with Active Page Highlight */}
        <nav className="hidden md:flex items-center gap-2 text-sm">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                  active
                    ? 'bg-[#C87A1E] text-[#F4EFE6] shadow-md shadow-[#C87A1E]/30 scale-105 border border-[#A15F10]'
                    : 'text-[#4A3B32] hover:text-[#C87A1E] hover:bg-[#EAE3D2]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Book Appointment CTA Button */}
        <div className="flex items-center gap-4">
          <Link
            href="/book"
            className={`px-5 py-2.5 font-black rounded-xl shadow-lg transition-all text-xs uppercase tracking-wider border ${
              pathname === '/book'
                ? 'bg-[#1C1613] text-[#F4EFE6] border-[#C87A1E] shadow-[#1C1613]/30 ring-2 ring-[#C87A1E]'
                : 'bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] shadow-[#C87A1E]/25 border-[#A15F10]'
            }`}
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </header>
  );
}
