import Link from 'next/link';

async function getAboutData() {
  try {
    const [resSettings, resMasters, resReviews, resServices] = await Promise.all([
      fetch('http://localhost:8000/api/v1/public/settings', { cache: 'no-store' }),
      fetch('http://localhost:8000/api/v1/public/masters', { cache: 'no-store' }),
      fetch('http://localhost:8000/api/v1/public/reviews', { cache: 'no-store' }),
      fetch('http://localhost:8000/api/v1/public/services', { cache: 'no-store' }),
    ]);

    const settings = resSettings.ok ? await resSettings.json() : {};
    const masters = resMasters.ok ? await resMasters.json() : [];
    const reviewsData = resReviews.ok ? await resReviews.json() : { average_rating: 5.0, total_reviews: 0 };
    const services = resServices.ok ? await resServices.json() : [];

    return { settings, masters, reviewsData, services };
  } catch (e) {
    return { settings: {}, masters: [], reviewsData: { average_rating: 5.0, total_reviews: 0 }, services: [] };
  }
}

export default async function AboutPage() {
  const { settings, masters, reviewsData, services } = await getAboutData();

  const storeName = settings.store_name || settings.business_name || 'Final Look Barbershop';
  const storeAddress = settings.store_address || settings.business_address || '123 Granville Street, Vancouver, BC V6B 2W6';
  const storePhone = settings.store_phone || settings.business_phone || '(236) 869-0052';
  const infoEmail = settings.info_email || settings.business_email || 'info@finallookbarbers.com';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* 1. Hero Header */}
      <div className="text-center space-y-4">
        <span className="text-xs font-black uppercase tracking-widest text-[#C87A1E]">Our Craft & Legacy</span>
        <h1 className="text-4xl sm:text-5xl font-black text-[#2C221E] tracking-wide uppercase">About {storeName}</h1>
        <p className="text-[#5C4D44] text-base sm:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
          Combining traditional barbering craftsmanship with modern style, razor precision, and bespoke luxury grooming service.
        </p>
      </div>

      {/* 2. Live Dynamic Business Stats Counter Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 text-center space-y-2 shadow-lg shadow-[#D5C9B3]/40">
          <p className="text-3xl sm:text-4xl font-black text-[#C87A1E]">10+</p>
          <p className="text-xs text-[#5C4D44] font-black uppercase tracking-wider">Years Experience</p>
        </div>
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 text-center space-y-2 shadow-lg shadow-[#D5C9B3]/40">
          <p className="text-3xl sm:text-4xl font-black text-[#15803D]">15,000+</p>
          <p className="text-xs text-[#5C4D44] font-black uppercase tracking-wider">Cuts Completed</p>
        </div>
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 text-center space-y-2 shadow-lg shadow-[#D5C9B3]/40">
          <p className="text-3xl sm:text-4xl font-black text-[#C87A1E]">{reviewsData.average_rating || 5.0}★</p>
          <p className="text-xs text-[#5C4D44] font-black uppercase tracking-wider">{reviewsData.total_reviews || 0} Client Reviews</p>
        </div>
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 text-center space-y-2 shadow-lg shadow-[#D5C9B3]/40">
          <p className="text-3xl sm:text-4xl font-black text-[#1D4ED8]">{masters.length}</p>
          <p className="text-xs text-[#5C4D44] font-black uppercase tracking-wider">Master Barbers</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto"><hr className="border-t-2 border-[#D5C9B3]" /></div>

      {/* 3. Our Story & Barber Philosophy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-8 space-y-5 shadow-xl shadow-[#D5C9B3]/40">
          <span className="text-xs font-black uppercase tracking-widest text-[#C87A1E]">ESTABLISHED CRAFTSMANSHIP</span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#2C221E]">Our Story & Barber Mission</h2>
          <p className="text-[#4A3B32] text-sm leading-relaxed font-medium">
            Founded with a passion to redefine the modern barbershop experience, {storeName} is built on dedication to precision technique, hospital-grade hygiene, and personalized customer care.
          </p>
          <p className="text-[#5C4D44] text-sm leading-relaxed font-medium">
            Every haircut, hot towel shave, and beard sculpting session is treated as a masterpiece. Our barbers take the time to consult with every client, ensuring a customized look that fits your facial structure and personal lifestyle.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 space-y-3 shadow-md">
            <h3 className="text-lg font-black text-[#2C221E] flex items-center gap-2">
              <span>💈</span>
              <span>Bespoke Hair Styling</span>
            </h3>
            <p className="text-xs text-[#5C4D44] font-medium leading-relaxed">
              From seamless skin fades and executive pompadours to textured tapers, our barbers master all classic and modern cutting techniques.
            </p>
          </div>

          <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 space-y-3 shadow-md">
            <h3 className="text-lg font-black text-[#2C221E] flex items-center gap-2">
              <span>♨️</span>
              <span>Hot Towel Straight Razor Shaves</span>
            </h3>
            <p className="text-xs text-[#5C4D44] font-medium leading-relaxed">
              Experience the luxury of essential oil steam towels, rich lathering, and smooth straight razor detailing for ultimate relaxation.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto"><hr className="border-t-2 border-[#D5C9B3]" /></div>

      {/* 4. Why Choose Final Look? (4 Pillars) */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-[#C87A1E]">THE STANDARDS OF EXCELLENCE</span>
          <h2 className="text-3xl font-black text-[#2C221E]">Why Clients Choose {storeName}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 space-y-3 shadow-md text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#E2D4BF] border border-[#C87A1E] flex items-center justify-center text-xl mx-auto">
              ✂️
            </div>
            <h4 className="text-base font-black text-[#2C221E]">Personal Consultations</h4>
            <p className="text-xs text-[#5C4D44] font-medium leading-relaxed">
              We analyze face shape and hair texture to craft a haircut tailored specifically to you.
            </p>
          </div>

          <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 space-y-3 shadow-md text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#E2D4BF] border border-[#C87A1E] flex items-center justify-center text-xl mx-auto">
              🧼
            </div>
            <h4 className="text-base font-black text-[#2C221E]">Sanitary Standards</h4>
            <p className="text-xs text-[#5C4D44] font-medium leading-relaxed">
              Hospital-grade sterilization for clippers, razors, tools, and leather chairs between every appointment.
            </p>
          </div>

          <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 space-y-3 shadow-md text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#E2D4BF] border border-[#C87A1E] flex items-center justify-center text-xl mx-auto">
              🧴
            </div>
            <h4 className="text-base font-black text-[#2C221E]">Premium Products</h4>
            <p className="text-xs text-[#5C4D44] font-medium leading-relaxed">
              Top-tier pomades, beard oils, and scalp conditioners sourced from leading global grooming brands.
            </p>
          </div>

          <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 space-y-3 shadow-md text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#E2D4BF] border border-[#C87A1E] flex items-center justify-center text-xl mx-auto">
              ⏰
            </div>
            <h4 className="text-base font-black text-[#2C221E]">On-Time Booking</h4>
            <p className="text-xs text-[#5C4D44] font-medium leading-relaxed">
              No long waiting queues. Book your exact time online and get served promptly upon arrival.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto"><hr className="border-t-2 border-[#D5C9B3]" /></div>

      {/* 5. Live Master Barbers Team Showcase */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-[#C87A1E]">MEET THE TEAM</span>
          <h2 className="text-3xl font-black text-[#2C221E]">Our Master Barbers ({masters.length})</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {masters.map((m: any) => (
            <div key={m.id} className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 text-center space-y-4 shadow-lg shadow-[#D5C9B3]/40">
              <div className="w-24 h-24 bg-[#E2D4BF] border-2 border-[#C87A1E] rounded-full flex items-center justify-center text-[#7A4508] font-black text-3xl mx-auto shadow-md overflow-hidden">
                {m.photo ? (
                  <img src={m.photo} alt={m.full_name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl text-[#C87A1E]">👤</span>
                )}
              </div>
              <div>
                <h3 className="text-lg font-black text-[#2C221E]">{m.full_name}</h3>
                <p className="text-xs text-[#C87A1E] font-black uppercase tracking-wider mt-0.5">{m.master_profile?.experience_years || 5}+ Years Experience</p>
              </div>
              <p className="text-xs text-[#5C4D44] leading-relaxed italic font-medium">"{m.master_profile?.bio}"</p>
              <Link href={`/book?master_id=${m.id}`} className="inline-block px-6 py-2.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider transition-all shadow-md">
                Book with {m.first_name}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Location & Booking CTA Box */}
      <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-8 text-center space-y-6 shadow-xl shadow-[#D5C9B3]/40">
        <div className="max-w-xl mx-auto space-y-3">
          <h2 className="text-2xl font-black text-[#2C221E]">Ready to Experience {storeName}?</h2>
          <p className="text-xs text-[#5C4D44] font-medium leading-relaxed">
            Visit us at {storeAddress} or call {storePhone} for inquiries.
          </p>
        </div>
        <div className="pt-2">
          <Link href="/book" className="px-8 py-4 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-2xl shadow-xl shadow-[#C87A1E]/30 text-sm uppercase tracking-wider inline-block border-2 border-[#A15F10]">
            Book Your Appointment Online ➔
          </Link>
        </div>
      </div>
    </div>
  );
}
