import Link from 'next/link';
import { notFound } from 'next/navigation';

async function getServices() {
  try {
    const res = await fetch('http://localhost:8000/api/v1/public/services', { cache: 'no-store' });
    return res.ok ? await res.json() : [];
  } catch (e) {
    return [];
  }
}

export default async function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const services = await getServices();
  const service = services.find((s: any) => s.slug === params.slug);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <h1 className="text-3xl font-bold text-white">Service Not Found</h1>
        <Link href="/services" className="inline-block px-6 py-3 bg-amber-500 text-slate-950 font-bold rounded-xl text-sm">
          Return to Services
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Service Details</span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-1">{service.name}</h1>
          </div>
          <div className="text-right">
            <span className="text-4xl font-black text-emerald-400 block">\${parseFloat(service.price).toFixed(2)}</span>
            <span className="text-xs font-bold text-slate-400 uppercase">{service.duration_minutes} Minutes Duration</span>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">Description & Included Care</h2>
          <p className="text-slate-300 text-sm leading-relaxed">{service.description}</p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-bold text-white text-sm">Ready to experience this service?</p>
            <p className="text-xs text-slate-400">Select your preferred barber date and time slot.</p>
          </div>
          <Link href={`/book?service_id=${service.id}`} className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 text-sm transition-all">
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}
