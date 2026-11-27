'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DynamicFooter() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [storeHours, setStoreHours] = useState<any[]>([]);

  useEffect(() => {
    // Fetch store settings from DB
    fetch('http://localhost:8000/api/v1/public/settings')
      .then(res => res.json())
      .then(data => setSettings(data || {}))
      .catch(() => {});

    // Fetch store operating hours from DB
    fetch('http://localhost:8000/api/v1/public/store-hours')
      .then(res => res.json())
      .then(data => setStoreHours(data || []))
      .catch(() => {});
  }, []);

  const formatTime = (timeStr?: string) => {
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':');
    let hour = parseInt(h, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${hour.toString().padStart(2, '0')}:${m} ${ampm}`;
  };

  const getFormattedDayHours = (dayOfWeek: number) => {
    const item = storeHours.find(h => h.day_of_week === dayOfWeek);
    if (!item || !item.is_open) return 'Closed';
    return `${formatTime(item.opening_time)} - ${formatTime(item.closing_time)}`;
  };

  // DB Settings Fallbacks
  const storeName = settings.store_name || settings.business_name || 'Final Look Barbershop';
  const storeAddress = settings.store_address || settings.business_address || '123 Granville Street, Vancouver, BC V6B 2W6';
  const storePhone = settings.store_phone || settings.business_phone || '(236) 869-0052';
  const infoEmail = settings.info_email || settings.business_email || 'info@finallookbarbers.com';

  const facebookUrl = settings.facebook_url || '#';
  const instagramUrl = settings.instagram_url || '#';
  const googleMapsUrl = settings.google_maps_url || '#';

  return (
    <footer className="bg-[#1C1613] text-[#E8DED1] border-t-4 border-[#C87A1E] pt-16 pb-12 mt-20 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand & Socials */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C87A1E] bg-[#1C1613] p-0.5">
              <img src="/logo.png" alt="Final Look Logo" className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <span className="font-black text-[#F4EFE6] text-lg tracking-wider block leading-none uppercase">{storeName}</span>
              <span className="text-[10px] text-[#C87A1E] font-black uppercase tracking-widest block mt-0.5">Master Barbers</span>
            </div>
          </div>
          <p className="text-xs text-[#B5A596] leading-relaxed font-medium">
            Vancouver’s premier barbershop for precision haircuts, luxury hot towel shaves, razor fades, and bespoke beard sculpting.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#2C221E] hover:bg-[#C87A1E] hover:text-[#F4EFE6] border border-[#C87A1E]/40 flex items-center justify-center text-xs text-[#C87A1E] font-bold transition-all" title="Facebook">
              f
            </a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#2C221E] hover:bg-[#C87A1E] hover:text-[#F4EFE6] border border-[#C87A1E]/40 flex items-center justify-center text-xs text-[#C87A1E] font-bold transition-all" title="Instagram">
              ig
            </a>
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-[#2C221E] hover:bg-[#C87A1E] hover:text-[#F4EFE6] border border-[#C87A1E]/40 flex items-center justify-center text-xs text-[#C87A1E] font-bold transition-all" title="Google Maps">
              📍
            </a>
          </div>
        </div>

        {/* Quick Navigation */}
        <div>
          <h4 className="text-sm font-black text-[#F4EFE6] uppercase tracking-wider mb-4 border-b border-[#362B25] pb-2">Quick Navigation</h4>
          <ul className="space-y-2.5 text-xs font-bold text-[#B5A596]">
            <li><Link href="/" className="hover:text-[#C87A1E] transition-colors">Home Page</Link></li>
            <li><Link href="/about" className="hover:text-[#C87A1E] transition-colors">About Our Craftsmen</Link></li>
            <li><Link href="/services" className="hover:text-[#C87A1E] transition-colors">Services & Pricing</Link></li>
            <li><Link href="/masters" className="hover:text-[#C87A1E] transition-colors">Our Master Barbers</Link></li>
            <li><Link href="/reviews" className="hover:text-[#C87A1E] transition-colors">Client Reviews</Link></li>
            <li><Link href="/book" className="hover:text-[#C87A1E] transition-colors">Online Booking Engine</Link></li>
            <li><Link href="/contact" className="hover:text-[#C87A1E] transition-colors">Contact Inquiries</Link></li>
          </ul>
        </div>

        {/* Operating Hours (Live from DB) */}
        <div>
          <h4 className="text-sm font-black text-[#F4EFE6] uppercase tracking-wider mb-4 border-b border-[#362B25] pb-2">Store Hours (Live DB)</h4>
          <ul className="space-y-2.5 text-xs font-bold text-[#B5A596]">
            <li className="flex justify-between"><span>Monday:</span> <span className="text-[#F4EFE6] font-mono">{getFormattedDayHours(1)}</span></li>
            <li className="flex justify-between"><span>Tuesday:</span> <span className="text-[#F4EFE6] font-mono">{getFormattedDayHours(2)}</span></li>
            <li className="flex justify-between"><span>Wednesday:</span> <span className="text-[#F4EFE6] font-mono">{getFormattedDayHours(3)}</span></li>
            <li className="flex justify-between"><span>Thursday:</span> <span className="text-[#F4EFE6] font-mono">{getFormattedDayHours(4)}</span></li>
            <li className="flex justify-between"><span>Friday:</span> <span className="text-[#F4EFE6] font-mono">{getFormattedDayHours(5)}</span></li>
            <li className="flex justify-between"><span>Saturday:</span> <span className="text-[#F4EFE6] font-mono">{getFormattedDayHours(6)}</span></li>
            <li className="flex justify-between text-[#C87A1E]"><span>Sunday:</span> <span className="font-mono font-black">{getFormattedDayHours(0)}</span></li>
          </ul>
        </div>

        {/* Contact Info (Live from DB Settings) */}
        <div>
          <h4 className="text-sm font-black text-[#F4EFE6] uppercase tracking-wider mb-4 border-b border-[#362B25] pb-2">Contact Details</h4>
          <p className="text-xs text-[#E8DED1] mb-2 font-medium">📍 {storeAddress}</p>
          <p className="text-xs text-[#C87A1E] font-black mb-2">📞 Phone: {storePhone}</p>
          <p className="text-xs text-[#B5A596] font-medium">✉️ Email: {infoEmail}</p>
          <div className="mt-4 pt-3 border-t border-[#362B25]">
            <Link href="/book" className="inline-block w-full py-2.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] text-center font-black rounded-xl text-xs uppercase tracking-wider border border-[#A15F10] transition-all shadow-md">
              Book Appointment Now
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#362B25] mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C7B6E] font-bold gap-4">
        <p>&copy; {new Date().getFullYear()} {storeName.toUpperCase()}. All rights reserved.</p>
        <p className="text-[11px] text-[#A39587]">Powered by System Settings API</p>
      </div>
    </footer>
  );
}
