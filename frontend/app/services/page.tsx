import Link from 'next/link';

async function getServices() {
  try {
    const res = await fetch('http://localhost:8000/api/v1/public/services', { cache: 'no-store' });
    return res.ok ? await res.json() : [];
  } catch (e) {
    return [];
  }
}

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-4">
        <span className="text-xs font-black uppercase tracking-widest text-[#C87A1E]">Our Offerings</span>
        <h1 className="text-4xl font-black text-[#2C221E] tracking-wide">Barber Services & Pricing</h1>
        <p className="text-[#5C4D44] text-sm max-w-xl mx-auto font-medium">
          Explore our range of professional haircut, beard styling, and hot towel treatments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s: any) => (
          <div key={s.id} className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-8 flex flex-col justify-between hover:border-[#C87A1E] shadow-xl shadow-[#D5C9B3]/40 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#7A4508] bg-[#E2D4BF] px-3 py-1 rounded-full border border-[#C5B39B]">
                  {s.duration_minutes} Mins
                </span>
                <span className="text-3xl font-black text-[#C87A1E]">${parseFloat(s.price).toFixed(2)}</span>
              </div>
              <h2 className="text-2xl font-black text-[#2C221E]">{s.name}</h2>
              <p className="text-[#5C4D44] text-xs leading-relaxed font-medium">{s.description}</p>
            </div>

            <div className="pt-6 border-t border-[#D5C9B3] mt-6 flex items-center justify-between">
              <Link href={`/book?service_id=${s.id}`} className="block w-full text-center py-3 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider transition-all shadow-md">
                Book This Service
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
