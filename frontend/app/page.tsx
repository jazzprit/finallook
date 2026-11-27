import Link from 'next/link';
import HeroSlider from './components/HeroSlider';

async function getHomeData() {
  try {
    const resServices = await fetch('http://localhost:8000/api/v1/public/services', { cache: 'no-store' });
    const services = resServices.ok ? await resServices.json() : [];

    const resMasters = await fetch('http://localhost:8000/api/v1/public/masters', { cache: 'no-store' });
    const masters = resMasters.ok ? await resMasters.json() : [];

    const resReviews = await fetch('http://localhost:8000/api/v1/public/reviews', { cache: 'no-store' });
    const reviewsData = resReviews.ok ? await resReviews.json() : { reviews: [] };

    return { services, masters, reviews: reviewsData.reviews || [] };
  } catch (e) {
    return { services: [], masters: [], reviews: [] };
  }
}

export default async function HomePage() {
  const { services, masters, reviews } = await getHomeData();

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Image Slider Section */}
      <HeroSlider />

      {/* Divider Line 1 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-t-2 border-[#D5C9B3]" />
      </div>

      {/* Services Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-xs font-black text-[#C87A1E] uppercase tracking-widest">Our Expertise</h2>
          <p className="text-3xl font-black text-[#2C221E]">Barber Services & Pricing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service: any) => (
            <div key={service.id} className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-8 flex flex-col justify-between hover:border-[#C87A1E] shadow-xl shadow-[#D5C9B3]/40 transition-all group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-[#7A4508] bg-[#E2D4BF] px-3 py-1 rounded-full border border-[#C5B39B]">
                    {service.duration_minutes} Minutes
                  </span>
                  <span className="text-2xl font-black text-[#C87A1E]">${parseFloat(service.price).toFixed(2)}</span>
                </div>
                <h3 className="text-xl font-black text-[#2C221E] group-hover:text-[#C87A1E] transition-colors">{service.name}</h3>
                <p className="text-[#5C4D44] text-xs leading-relaxed font-medium">{service.description}</p>
              </div>

              <div className="pt-6 border-t border-[#D5C9B3] mt-6">
                <Link href={`/book?service_id=${service.id}`} className="block text-center w-full py-3 bg-[#2C221E] hover:bg-[#C87A1E] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider transition-all shadow-md">
                  Book This Service
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider Line 2 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-t-2 border-[#D5C9B3]" />
      </div>

      {/* Barbers Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-xs font-black text-[#C87A1E] uppercase tracking-widest">The Craftsmen</h2>
          <p className="text-3xl font-black text-[#2C221E]">Meet Our Master Barbers</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {masters.map((master: any) => (
            <div key={master.id} className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 text-center space-y-4 hover:border-[#C87A1E] shadow-lg shadow-[#D5C9B3]/40 transition-all">
              <div className="w-24 h-24 bg-[#E2D4BF] border-2 border-[#C87A1E] rounded-full flex items-center justify-center text-[#7A4508] font-black text-3xl mx-auto shadow-md overflow-hidden">
                {master.photo ? (
                  <img src={master.photo} alt={master.full_name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl text-[#C87A1E]">👤</span>
                )}
              </div>
              <div>
                <h3 className="text-lg font-black text-[#2C221E]">{master.full_name}</h3>
                <p className="text-xs text-[#C87A1E] font-black uppercase tracking-wider mt-0.5">{master.master_profile?.experience_years || 5}+ Years Experience</p>
              </div>
              <p className="text-xs text-[#5C4D44] leading-relaxed italic font-medium">"{master.master_profile?.bio}"</p>
              <Link href={`/book?master_id=${master.id}`} className="inline-block px-6 py-2.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider transition-all shadow-md">
                Book with {master.first_name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Divider Line 3 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-t-2 border-[#D5C9B3]" />
      </div>

      {/* Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-xs font-black text-[#C87A1E] uppercase tracking-widest">Client Testimonials</h2>
          <p className="text-3xl font-black text-[#2C221E]">What Our Customers Say</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.slice(0, 3).map((r: any) => (
            <div key={r.id} className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 space-y-4 shadow-lg shadow-[#D5C9B3]/40">
              <div className="text-[#C87A1E] text-sm font-black">★ ★ ★ ★ ★</div>
              <p className="text-[#4A3B32] text-xs italic font-medium leading-relaxed">"{r.review}"</p>
              <div className="border-t border-[#D5C9B3] pt-3">
                <p className="text-xs font-black text-[#2C221E]">{r.customer?.full_name || 'Verified Customer'}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
