import Link from 'next/link';
import { encryptId } from '../lib/crypto';

async function getMasters() {
  try {
    const res = await fetch('http://localhost:8000/api/v1/public/masters', { cache: 'no-store' });
    return res.ok ? await res.json() : [];
  } catch (e) {
    return [];
  }
}

export default async function MastersPage() {
  const masters = await getMasters();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-4">
        <span className="text-xs font-black uppercase tracking-widest text-[#C87A1E]">Master Craftsmen</span>
        <h1 className="text-4xl font-black text-[#2C221E] tracking-wide">Our Master Barbers</h1>
        <p className="text-[#5C4D44] text-sm max-w-xl mx-auto font-medium">
          Passionate professionals specialized in modern fades, traditional razor shaves, and beard sculpting.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {masters.map((master: any) => {
          const services = master.assigned_services || [];
          const encryptedMasterId = encryptId(master.id);

          return (
            <div key={master.id} className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-8 flex flex-col justify-between space-y-6 hover:border-[#C87A1E] shadow-xl shadow-[#D5C9B3]/40 transition-all relative">
              <div className="space-y-5 text-center">
                {/* Master Avatar Badge */}
                <div className="w-28 h-28 bg-[#E2D4BF] border-2 border-[#C87A1E] rounded-full flex items-center justify-center text-[#7A4508] font-black text-4xl mx-auto shadow-md overflow-hidden">
                  {master.photo ? (
                    <img src={master.photo} alt={master.full_name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-5xl text-[#C87A1E]">👤</span>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-black text-[#2C221E]">{master.full_name}</h2>
                  <p className="text-xs text-[#C87A1E] font-black mt-1 uppercase tracking-wider">
                    {master.master_profile?.experience_years || 5}+ Years Experience
                  </p>
                </div>

                {master.master_profile?.bio && (
                  <p className="text-xs text-[#5C4D44] leading-relaxed italic font-medium">
                    "{master.master_profile.bio}"
                  </p>
                )}

                {/* Offered Services Section */}
                <div className="pt-4 border-t border-[#D5C9B3] text-left space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#7A4508] flex items-center gap-1.5">
                      <span>💈</span>
                      <span>Services Offered</span>
                    </span>
                    <span className="text-[10px] font-bold bg-[#E2D4BF] text-[#7A4508] px-2 py-0.5 rounded-full border border-[#C5B39B]">
                      {services.length} Services
                    </span>
                  </div>

                  {services.length > 0 ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {services.map((service: any) => (
                        <div key={service.id} className="bg-[#F4EFE6] border border-[#CFC3B0] hover:border-[#C87A1E] px-3 py-1.5 rounded-xl text-xs flex items-center justify-between gap-2 w-full transition-all">
                          <span className="font-bold text-[#2C221E] truncate">{service.name}</span>
                          <div className="flex items-center gap-2 flex-shrink-0 font-mono">
                            <span className="text-[10px] text-[#7A6B60]">{service.duration_minutes}m</span>
                            <span className="font-black text-[#C87A1E] text-xs">${service.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#7A6B60] italic">All barber services available</p>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-[#D5C9B3]">
                <Link 
                  href={`/book?master_id=${encryptedMasterId}`} 
                  className="block w-full py-3.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-xs shadow-lg shadow-[#C87A1E]/25 text-center uppercase tracking-wider transition-all border-2 border-[#A15F10]"
                >
                  Book Appointment with {master.first_name}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
