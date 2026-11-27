'use client';

import { useState, useEffect } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Settings & Store Hours state
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [storeHours, setStoreHours] = useState<any[]>([]);

  useEffect(() => {
    // Fetch public settings
    fetch('http://localhost:8000/api/v1/public/settings')
      .then(res => res.json())
      .then(data => setSettings(data || {}))
      .catch(() => {});

    // Fetch store operating hours
    fetch('http://localhost:8000/api/v1/public/store-hours')
      .then(res => res.json())
      .then(data => setStoreHours(data || []))
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await fetch('http://localhost:8000/api/v1/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setLoading(false);

      if (res.ok && data.success !== false) {
        setSuccessMsg(data.message || 'Thank you for contacting Final Look Barbershop! We have received your message and will respond within 24 hours.');
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      } else {
        setErrorMsg(data.message || 'Action Failed: Could not submit contact message.');
      }
    } catch (err: any) {
      setLoading(false);
      setErrorMsg('Network Error / Backend Connection Refused (http://localhost:8000). Please ensure backend server is running.');
    }
  };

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
    if (!item || !item.is_open) return 'CLOSED';
    return `${formatTime(item.opening_time)} - ${formatTime(item.closing_time)}`;
  };

  const storeName = settings.store_name || settings.business_name || 'Final Look Barbershop';
  const storeAddress = settings.store_address || settings.business_address || '123 Granville Street, Vancouver, BC V6B 2W6';
  const storePhone = settings.store_phone || settings.business_phone || '(236) 869-0052';
  const infoEmail = settings.info_email || settings.business_email || 'jazzpritsingh@gmail.com';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center space-y-4">
        <span className="text-xs font-black uppercase tracking-widest text-[#C87A1E]">Get In Touch</span>
        <h1 className="text-4xl font-black text-[#2C221E] tracking-wide">Contact {storeName}</h1>
        <p className="text-[#5C4D44] text-sm max-w-xl mx-auto font-medium">
          Have questions or special inquiries? Reach out to our front desk team and we will respond within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-8 space-y-6 shadow-xl shadow-[#D5C9B3]/40 relative">
          <h2 className="text-xl font-black text-[#2C221E] tracking-wide">Send Us a Message</h2>

          {successMsg && (
            <div className="bg-[#E2D4BF] border-2 border-[#C87A1E] text-[#7A4508] p-5 rounded-2xl text-xs font-bold shadow-sm space-y-1 flex items-start gap-3">
              <span className="text-base">✓</span>
              <div>
                <p className="font-extrabold text-sm text-[#7A4508]">Message Received!</p>
                <p className="text-[#5C3707] font-medium leading-relaxed mt-1">{successMsg}</p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="bg-[#F8E1E1] border-2 border-[#E59898] text-[#801B1B] p-4 rounded-2xl text-xs font-bold shadow-sm flex items-center gap-3">
              <span className="text-base">⚠️</span>
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">Full Name *</label>
                <input 
                  type="text" 
                  required 
                  value={form.name} 
                  onChange={e => setForm({...form, name: e.target.value})} 
                  placeholder="e.g. John Smith"
                  className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-4 py-3 text-sm text-[#2C221E] placeholder-[#8C7B6E] focus:border-[#C87A1E] focus:outline-none font-bold" 
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">Email Address *</label>
                <input 
                  type="email" 
                  required 
                  value={form.email} 
                  onChange={e => setForm({...form, email: e.target.value})} 
                  placeholder="john@example.com"
                  className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-4 py-3 text-sm text-[#2C221E] placeholder-[#8C7B6E] focus:border-[#C87A1E] focus:outline-none font-bold" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">Phone Number</label>
                <input 
                  type="text" 
                  value={form.phone} 
                  onChange={e => setForm({...form, phone: e.target.value})} 
                  placeholder="(236) 869-0052"
                  className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-4 py-3 text-sm text-[#2C221E] placeholder-[#8C7B6E] focus:border-[#C87A1E] focus:outline-none font-bold" 
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">Subject *</label>
                <input 
                  type="text" 
                  required 
                  value={form.subject} 
                  onChange={e => setForm({...form, subject: e.target.value})} 
                  placeholder="General Inquiry / Special Event"
                  className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-4 py-3 text-sm text-[#2C221E] placeholder-[#8C7B6E] focus:border-[#C87A1E] focus:outline-none font-bold" 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">Your Message *</label>
              <textarea 
                required 
                rows={5} 
                value={form.message} 
                onChange={e => setForm({...form, message: e.target.value})} 
                placeholder="How can our barbers help you today?"
                className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl p-4 text-sm text-[#2C221E] placeholder-[#8C7B6E] focus:border-[#C87A1E] focus:outline-none font-bold"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl shadow-lg shadow-[#C87A1E]/25 text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-[#A15F10]"
            >
              {loading && <span className="w-4 h-4 border-2 border-[#F4EFE6] border-t-transparent rounded-full animate-spin"></span>}
              <span>{loading ? 'Submitting Message...' : 'Send Message'}</span>
            </button>
          </form>
        </div>

        {/* Dynamic Contact Details & Real Operating Hours */}
        <div className="space-y-8">
          <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-8 space-y-6 shadow-xl shadow-[#D5C9B3]/40">
            <h2 className="text-xl font-black text-[#2C221E] tracking-wide">Visit Our Barber Shop</h2>
            <div className="space-y-4 text-sm text-[#4A3B32]">
              <div className="flex items-start gap-3">
                <span className="text-[#C87A1E] text-lg">📍</span>
                <div>
                  <strong className="text-[#2C221E] block font-black">Address</strong>
                  <span className="font-medium">{storeAddress}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#C87A1E] text-lg">📞</span>
                <div>
                  <strong className="text-[#2C221E] block font-black">Phone Number</strong>
                  <span className="font-medium">{storePhone}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-[#C87A1E] text-lg">✉️</span>
                <div>
                  <strong className="text-[#2C221E] block font-black">Info Email</strong>
                  <span className="font-medium">{infoEmail}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-8 space-y-4 shadow-xl shadow-[#D5C9B3]/40">
            <div className="flex items-center justify-between border-b border-[#D5C9B3] pb-3">
              <h2 className="text-xl font-black text-[#2C221E] tracking-wide">Weekly Store Hours</h2>
              <span className="text-[10px] font-black uppercase bg-[#DCFCE7] text-[#15803D] px-3 py-1 rounded-full border border-[#86EFAC]">
                Live Operating Schedule
              </span>
            </div>
            <div className="space-y-2.5 text-xs text-[#4A3B32] pt-2">
              <div className="flex justify-between py-1.5 border-b border-[#D5C9B3]/60">
                <span className="font-bold text-[#5C4D44]">Monday</span>
                <span className="font-black text-[#2C221E]">{getFormattedDayHours(1)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#D5C9B3]/60">
                <span className="font-bold text-[#5C4D44]">Tuesday</span>
                <span className="font-black text-[#2C221E]">{getFormattedDayHours(2)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#D5C9B3]/60">
                <span className="font-bold text-[#5C4D44]">Wednesday</span>
                <span className="font-black text-[#2C221E]">{getFormattedDayHours(3)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#D5C9B3]/60">
                <span className="font-bold text-[#5C4D44]">Thursday</span>
                <span className="font-black text-[#2C221E]">{getFormattedDayHours(4)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#D5C9B3]/60">
                <span className="font-bold text-[#5C4D44]">Friday</span>
                <span className="font-black text-[#2C221E]">{getFormattedDayHours(5)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#D5C9B3]/60">
                <span className="font-bold text-[#5C4D44]">Saturday</span>
                <span className="font-black text-[#2C221E]">{getFormattedDayHours(6)}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="font-bold text-[#5C4D44]">Sunday</span>
                <span className="font-black text-[#C87A1E]">{getFormattedDayHours(0)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
