'use client';

export default function LoadingSpinner({ message = 'Loading...' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4 text-center my-8">
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Outer Rotating Amber Gold Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-[#C87A1E]/20 border-t-[#C87A1E] animate-spin"></div>
        {/* Inner Pulsing Logo Image */}
        <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C87A1E] bg-[#1C1613] p-0.5 shadow-md animate-pulse">
          <img src="/logo.png" alt="Loading Barber Logo" className="w-full h-full object-cover rounded-full" />
        </div>
      </div>
      <p className="text-xs font-black uppercase tracking-wider text-[#C87A1E] animate-pulse">
        {message}
      </p>
    </div>
  );
}
