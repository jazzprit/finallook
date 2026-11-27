'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { decryptId } from '../lib/crypto';
import LoadingSpinner from '../components/LoadingSpinner';

// Custom Interactive Visual Calendar Component (Warm Parchment Theme - No White)
function InteractiveCalendar({ selectedDate, onSelectDate }: { selectedDate: string; onSelectDate: (dateStr: string) => void }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const parsedSelected = selectedDate ? new Date(selectedDate + 'T00:00:00') : today;
  const [currentMonth, setCurrentMonth] = useState(new Date(parsedSelected.getFullYear(), parsedSelected.getMonth(), 1));

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const isToday = (d: number) => {
    return today.getDate() === d && today.getMonth() === month && today.getFullYear() === year;
  };

  const isSelected = (d: number) => {
    const dStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    return selectedDate === dStr;
  };

  const isPast = (d: number) => {
    const checkDate = new Date(year, month, d);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate < today;
  };

  const handleDayClick = (d: number) => {
    if (isPast(d)) return;
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    onSelectDate(dateStr);
  };

  return (
    <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 shadow-md space-y-4 max-w-md mx-auto">
      {/* Calendar Month Header */}
      <div className="flex items-center justify-between border-b border-[#D5C9B3] pb-3">
        <button 
          type="button"
          onClick={prevMonth} 
          className="p-2 bg-[#F4EFE6] hover:bg-[#E2D4BF] text-[#2C221E] rounded-xl font-bold transition-all border border-[#C5B39B]"
        >
          &larr;
        </button>
        <h3 className="text-base font-black text-[#C87A1E] uppercase tracking-wider">
          {monthNames[month]} {year}
        </h3>
        <button 
          type="button"
          onClick={nextMonth} 
          className="p-2 bg-[#F4EFE6] hover:bg-[#E2D4BF] text-[#2C221E] rounded-xl font-bold transition-all border border-[#C5B39B]"
        >
          &rarr;
        </button>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {dayNames.map((day, idx) => (
          <span key={idx} className="text-[11px] font-black uppercase text-[#7A6B60] py-1">
            {day}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {/* Empty slots before first day */}
        {Array.from({ length: firstDayIndex }).map((_, idx) => (
          <div key={`empty-${idx}`} className="p-2"></div>
        ))}

        {/* Days of month */}
        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const day = idx + 1;
          const past = isPast(day);
          const active = isSelected(day);
          const todayDay = isToday(day);

          return (
            <button
              key={day}
              type="button"
              disabled={past}
              onClick={() => handleDayClick(day)}
              className={`p-2.5 rounded-xl font-bold text-xs transition-all flex flex-col items-center justify-center relative ${
                active 
                  ? 'bg-[#C87A1E] text-[#F4EFE6] shadow-md shadow-[#C87A1E]/30 scale-105 border-2 border-[#A15F10] font-black' 
                  : past 
                  ? 'text-[#A39587] cursor-not-allowed opacity-40' 
                  : todayDay 
                  ? 'bg-[#E2D4BF] border-2 border-[#C87A1E] text-[#7A4508] font-black hover:bg-[#D9C6AC]' 
                  : 'bg-[#F4EFE6] border border-[#CFC3B0] text-[#2C221E] hover:border-[#C87A1E] hover:bg-[#EAE3D2]'
              }`}
            >
              <span>{day}</span>
              {todayDay && !active && (
                <span className="w-1.5 h-1.5 bg-[#C87A1E] rounded-full mt-0.5"></span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BookingContent() {
  const searchParams = useSearchParams();
  const masterIdParam = searchParams.get('master_id');
  const serviceIdParam = searchParams.get('service_id');

  const decryptedMasterId = decryptId(masterIdParam);

  const [step, setStep] = useState(1);
  const [services, setServices] = useState<any[]>([]);
  const [masters, setMasters] = useState<any[]>([]);
  const [availableSlots, setAvailableSlots] = useState<any[]>([]);

  const [selectedMaster, setSelectedMaster] = useState<any>(null);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);

  const [isDateOpen, setIsDateOpen] = useState<boolean>(true);
  const [dateClosedReason, setDateClosedReason] = useState<string>('');

  const [customer, setCustomer] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [bookingResult, setBookingResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const navigateStep = (targetStep: number) => {
    setErrorMsg('');
    setStep(targetStep);
  };

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:8000/api/v1/public/masters').then(res => res.json()),
      fetch('http://localhost:8000/api/v1/public/services').then(res => res.json())
    ])
    .then(([mastersData, servicesData]) => {
      setMasters(mastersData);
      setServices(servicesData);
      setInitialLoading(false);

      if (mastersData.length > 0) {
        if (decryptedMasterId || masterIdParam) {
          const matched = mastersData.find((m: any) => m.id == decryptedMasterId || m.id == masterIdParam);
          if (matched) setSelectedMaster(matched);
          else setSelectedMaster(mastersData[0]);
        } else {
          setSelectedMaster(mastersData[0]);
        }
      }

      if (serviceIdParam && servicesData.length > 0) {
        const matched = servicesData.find((s: any) => s.id == serviceIdParam);
        if (matched) setSelectedService(matched);
      }
    })
    .catch(() => setInitialLoading(false));
  }, [masterIdParam, serviceIdParam]);

  const filteredServices = services.filter((s: any) => {
    if (!selectedMaster) return true;
    if (!selectedMaster.assigned_services || selectedMaster.assigned_services.length === 0) return true;
    return selectedMaster.assigned_services.some((as: any) => as.id === s.id);
  });

  useEffect(() => {
    if (filteredServices.length > 0) {
      if (!selectedService || !filteredServices.some((fs: any) => fs.id === selectedService.id)) {
        setSelectedService(filteredServices[0]);
      }
    }
  }, [selectedMaster, services]);

  useEffect(() => {
    if (selectedMaster && selectedService && selectedDate) {
      setLoading(true);
      setErrorMsg('');
      setIsDateOpen(true);
      setDateClosedReason('');
      setSelectedSlot(null);

      fetch(`http://localhost:8000/api/v1/public/availability?service_id=${selectedService.id}&date=${selectedDate}&master_id=${selectedMaster.id}`)
        .then(res => res.json())
        .then(data => {
          setLoading(false);
          if (data.available) {
            const rawSlots = data.slots || [];
            const openOnly = rawSlots.filter((slot: any) => slot.available !== false && !slot.is_booked);
            setAvailableSlots(openOnly);
            setIsDateOpen(true);
          } else {
            setAvailableSlots([]);
            setIsDateOpen(false);
            setDateClosedReason(data.reason || 'Barber is closed on this date.');
          }
        })
        .catch(() => {
          setLoading(false);
          setAvailableSlots([]);
          setIsDateOpen(false);
          setDateClosedReason('Error checking date availability.');
        });
    }
  }, [selectedMaster, selectedService, selectedDate]);

  const handleConfirmBooking = () => {
    if (!selectedMaster || !selectedService || !selectedDate || !selectedSlot || !customer.first_name || !customer.email || !customer.phone) {
      setErrorMsg('Please complete all required customer details and select a barber.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    const payload = {
      service_id: selectedService.id,
      master_id: selectedMaster.id,
      appointment_date: selectedDate,
      start_time: selectedSlot.start_time,
      customer_first_name: customer.first_name,
      customer_last_name: customer.last_name,
      customer_email: customer.email,
      customer_phone: customer.phone,
      customer_notes: customer.notes,
    };

    fetch('http://localhost:8000/api/v1/public/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(res => res.json())
      .then(data => {
        setLoading(false);
        if (data.success) {
          setBookingResult(data.appointment);
          navigateStep(7);
        } else {
          setErrorMsg(data.message || 'Failed to complete booking.');
        }
      })
      .catch(() => {
        setLoading(false);
        setErrorMsg('Booking server error. Please try again.');
      });
  };

  if (initialLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <LoadingSpinner message="Initializing Booking Engine & Barber Availability..." />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-black uppercase tracking-widest text-[#C87A1E]">Online Appointment Engine</span>
        <h1 className="text-3xl font-black text-[#2C221E] tracking-wide">Book Your Barber Service</h1>
      </div>

      {/* Step Indicator Bar */}
      {step < 7 && (
        <div className="flex items-center justify-between bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-2xl p-4 text-xs font-bold shadow-md overflow-x-auto">
          <button type="button" onClick={() => navigateStep(1)} className="flex items-center gap-1">
            <span className={step >= 1 ? 'text-[#C87A1E] font-black' : 'text-[#8C7B6E]'}>1. Barber</span>
          </button>
          <span className="text-[#C5B39B]">➔</span>
          <button type="button" onClick={() => navigateStep(2)} className="flex items-center gap-1">
            <span className={step >= 2 ? 'text-[#C87A1E] font-black' : 'text-[#8C7B6E]'}>2. Service</span>
          </button>
          <span className="text-[#C5B39B]">➔</span>
          <button type="button" onClick={() => navigateStep(3)} className="flex items-center gap-1">
            <span className={step >= 3 ? 'text-[#C87A1E] font-black' : 'text-[#8C7B6E]'}>3. Date & Time</span>
          </button>
          <span className="text-[#C5B39B]">➔</span>
          <button type="button" onClick={() => navigateStep(4)} className="flex items-center gap-1">
            <span className={step >= 4 ? 'text-[#C87A1E] font-black' : 'text-[#8C7B6E]'}>4. Details</span>
          </button>
          <span className="text-[#C5B39B]">➔</span>
          <button type="button" onClick={() => navigateStep(5)} className="flex items-center gap-1">
            <span className={step >= 5 ? 'text-[#C87A1E] font-black' : 'text-[#8C7B6E]'}>5. Confirm</span>
          </button>
        </div>
      )}

      {/* Error Message Banner */}
      {errorMsg && (
        <div className="bg-[#F8E1E1] border-2 border-[#E59898] text-[#801B1B] p-4 rounded-2xl text-xs font-bold shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">⚠️</span>
            <span>{errorMsg}</span>
          </div>
          <button type="button" onClick={() => setErrorMsg('')} className="text-[#801B1B] font-black hover:opacity-75">&times;</button>
        </div>
      )}

      {/* STEP 1: Select Master Barber */}
      {step === 1 && (
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 md:p-8 space-y-6 shadow-xl shadow-[#D5C9B3]/40">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-[#2C221E]">Step 1: Select Master Barber</h2>
            <span className="text-xs font-bold text-[#7A4508] bg-[#E2D4BF] px-3 py-1 rounded-full border border-[#C5B39B]">
              Barber Selection Required
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {masters.map((m: any) => (
              <div 
                key={m.id} 
                onClick={() => { setSelectedMaster(m); setErrorMsg(''); }}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-4 ${selectedMaster?.id === m.id ? 'bg-[#E2D4BF] border-[#C87A1E] text-[#2C221E] shadow-md font-bold' : 'bg-[#F4EFE6] border-[#CFC3B0] text-[#4A3B32] hover:border-[#C5B39B]'}`}
              >
                <div className="w-12 h-12 rounded-full bg-[#E2D4BF] text-[#7A4508] flex items-center justify-center font-black text-lg border border-[#C5B39B] overflow-hidden flex-shrink-0">
                  {m.photo ? (
                    <img src={m.photo} alt={m.full_name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xl text-[#C87A1E]">👤</span>
                  )}
                </div>
                <div>
                  <p className="font-black text-base text-[#2C221E]">{m.full_name}</p>
                  <p className="text-xs text-[#C87A1E] font-bold">{m.master_profile?.experience_years || 5}+ Years Exp</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4">
            <button 
              type="button" 
              onClick={() => navigateStep(2)} 
              disabled={!selectedMaster} 
              className="px-6 py-3.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-[#C87A1E]/25 disabled:opacity-50 border-2 border-[#A15F10]"
            >
              Next: Select Services Provided ➔
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Select Services Offered by Barber */}
      {step === 2 && (
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 md:p-8 space-y-6 shadow-xl shadow-[#D5C9B3]/40">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-[#2C221E]">Step 2: Choose Service Offered by {selectedMaster ? selectedMaster.full_name : 'Barber'}</h2>
            <span className="text-xs font-bold text-[#7A4508] bg-[#E2D4BF] px-3 py-1 rounded-full border border-[#C5B39B]">
              {filteredServices.length} Services Provided
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredServices.map((s: any) => (
              <div 
                key={s.id} 
                onClick={() => { setSelectedService(s); setErrorMsg(''); }}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${selectedService?.id === s.id ? 'bg-[#E2D4BF] border-[#C87A1E] text-[#2C221E] shadow-md' : 'bg-[#F4EFE6] border-[#CFC3B0] text-[#4A3B32] hover:border-[#C5B39B]'}`}
              >
                <div>
                  <p className="font-black text-base text-[#2C221E]">{s.name}</p>
                  <p className="text-xs text-[#5C4D44] font-bold mt-1">{s.duration_minutes} Mins Duration</p>
                </div>
                <p className="text-xl font-black text-[#C87A1E]">${parseFloat(s.price).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-between pt-4">
            <button 
              type="button" 
              onClick={() => navigateStep(1)} 
              className="px-5 py-3 bg-[#E2D4BF] hover:bg-[#D9C6AC] text-[#2C221E] font-black rounded-xl text-xs uppercase tracking-wider border border-[#C5B39B]"
            >
              ⬅ Back
            </button>
            <button 
              type="button" 
              onClick={() => navigateStep(3)} 
              disabled={!selectedService} 
              className="px-6 py-3.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-[#C87A1E]/25 disabled:opacity-50 border-2 border-[#A15F10]"
            >
              Next: Select Date & Available Time ➔
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Interactive Calendar & AVAILABLE Time Slots ONLY */}
      {step === 3 && (
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 md:p-8 space-y-8 shadow-xl shadow-[#D5C9B3]/40">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-[#2C221E]">Step 3: Select Appointment Date & Time</h2>
              <p className="text-xs text-[#5C4D44] font-medium mt-0.5">Pick an open date on the calendar below to view available time slots.</p>
            </div>
            <span className="text-xs font-bold text-[#7A4508] bg-[#E2D4BF] px-3 py-1 rounded-full border border-[#C5B39B]">
              {selectedMaster?.full_name}
            </span>
          </div>

          {/* Interactive Month View Calendar Component */}
          <InteractiveCalendar 
            selectedDate={selectedDate} 
            onSelectDate={(newDate) => {
              setSelectedDate(newDate);
              setSelectedSlot(null);
              setErrorMsg('');
            }} 
          />

          {!isDateOpen && (
            <div className="bg-[#F8E1E1] border-2 border-[#E59898] text-[#801B1B] p-5 rounded-2xl space-y-1">
              <div className="flex items-center gap-2 font-bold text-sm">
                <span>⚠️</span>
                <span>Barber Closed on {selectedDate}</span>
              </div>
              <p className="text-xs text-[#4A3B32] font-medium pl-6">{dateClosedReason}</p>
              <p className="text-xs text-[#7A4508] font-bold pl-6 mt-2">Please pick another working date on the calendar above to view available time slots.</p>
            </div>
          )}

          {isDateOpen && (
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-[#2C221E] uppercase tracking-wider flex items-center gap-2">
                  <span>⏰ Available Time Slots for {selectedDate}</span>
                </h3>
                <span className="text-xs font-bold text-[#15803D] bg-[#DCFCE7] px-3 py-1 rounded-full border border-[#86EFAC]">
                  {availableSlots.length} Open Slots
                </span>
              </div>

              {loading && <LoadingSpinner message="Checking barber availability & open time slots..." />}

              {!loading && availableSlots.length === 0 && (
                <p className="text-xs text-[#801B1B] bg-[#F8E1E1] p-4 rounded-xl border border-[#E59898] font-bold">
                  No open time slots available on this date. Please select another date on the calendar.
                </p>
              )}

              {/* Grid of ONLY Available Time Slots */}
              {!loading && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {availableSlots.map((slot: any, idx: number) => (
                    <button 
                      key={idx} 
                      type="button"
                      onClick={() => { setSelectedSlot(slot); setErrorMsg(''); }}
                      className={`p-3.5 rounded-xl border-2 text-center transition-all text-xs font-black ${selectedSlot?.time === slot.time ? 'bg-[#C87A1E] text-[#F4EFE6] border-[#A15F10] shadow-md scale-105' : 'bg-[#F4EFE6] border-[#CFC3B0] text-[#2C221E] hover:border-[#C87A1E]'}`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex justify-between pt-4 border-t border-[#D5C9B3]">
            <button 
              type="button" 
              onClick={() => navigateStep(2)} 
              className="px-5 py-3 bg-[#E2D4BF] hover:bg-[#D9C6AC] text-[#2C221E] font-black rounded-xl text-xs uppercase tracking-wider border border-[#C5B39B]"
            >
              ⬅ Back
            </button>
            <button 
              type="button" 
              onClick={() => navigateStep(4)} 
              disabled={!selectedSlot || !isDateOpen} 
              className="px-6 py-3.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-[#C87A1E]/25 disabled:opacity-50 border-2 border-[#A15F10]"
            >
              Next: Customer Info ➔
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Customer Information */}
      {step === 4 && (
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 md:p-8 space-y-6 shadow-xl shadow-[#D5C9B3]/40">
          <h2 className="text-xl font-black text-[#2C221E]">Step 4: Enter Your Contact Details</h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">First Name *</label>
                <input 
                  type="text" 
                  required 
                  value={customer.first_name} 
                  onChange={e => { setCustomer({...customer, first_name: e.target.value}); setErrorMsg(''); }} 
                  className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-4 py-3 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold" 
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">Last Name *</label>
                <input 
                  type="text" 
                  required 
                  value={customer.last_name} 
                  onChange={e => { setCustomer({...customer, last_name: e.target.value}); setErrorMsg(''); }} 
                  className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-4 py-3 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">Email Address *</label>
                <input 
                  type="email" 
                  required 
                  value={customer.email} 
                  onChange={e => { setCustomer({...customer, email: e.target.value}); setErrorMsg(''); }} 
                  className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-4 py-3 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold" 
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">Phone Number *</label>
                <input 
                  type="text" 
                  required 
                  value={customer.phone} 
                  onChange={e => { setCustomer({...customer, phone: e.target.value}); setErrorMsg(''); }} 
                  className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl px-4 py-3 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold" 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-[#4A3B32] mb-1.5">Haircut Style Preferences / Notes</label>
              <textarea 
                rows={3} 
                value={customer.notes} 
                onChange={e => setCustomer({...customer, notes: e.target.value})} 
                placeholder="Any specific style instructions for your barber..." 
                className="w-full bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-xl p-3 text-sm text-[#2C221E] focus:border-[#C87A1E] font-bold"
              ></textarea>
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-[#D5C9B3]">
            <button 
              type="button" 
              onClick={() => navigateStep(3)} 
              className="px-5 py-3 bg-[#E2D4BF] hover:bg-[#D9C6AC] text-[#2C221E] font-black rounded-xl text-xs uppercase tracking-wider border border-[#C5B39B]"
            >
              ⬅ Back
            </button>
            <button 
              type="button" 
              onClick={() => navigateStep(5)} 
              disabled={!customer.first_name || !customer.email || !customer.phone} 
              className="px-6 py-3.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-[#C87A1E]/25 disabled:opacity-50 border-2 border-[#A15F10]"
            >
              Next: Review Summary ➔
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Review & Confirm Booking */}
      {step === 5 && (
        <div className="bg-[#EAE3D2] border-2 border-[#D5C9B3] rounded-3xl p-6 md:p-8 space-y-6 shadow-xl shadow-[#D5C9B3]/40">
          <h2 className="text-xl font-black text-[#2C221E]">Step 5: Review & Confirm Appointment</h2>

          {loading ? (
            <LoadingSpinner message="Processing & Securing Appointment Booking..." />
          ) : (
            <>
              <div className="bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-2xl p-6 space-y-4 text-sm">
                <div className="flex justify-between border-b border-[#D5C9B3] pb-3">
                  <span className="text-[#5C4D44] font-bold">Master Barber:</span>
                  <span className="font-black text-[#C87A1E]">{selectedMaster?.full_name}</span>
                </div>
                <div className="flex justify-between border-b border-[#D5C9B3] pb-3">
                  <span className="text-[#5C4D44] font-bold">Selected Service:</span>
                  <span className="font-black text-[#2C221E]">{selectedService?.name}</span>
                </div>
                <div className="flex justify-between border-b border-[#D5C9B3] pb-3">
                  <span className="text-[#5C4D44] font-bold">Duration & Price:</span>
                  <span className="font-black text-[#15803D]">{selectedService?.duration_minutes} Mins (${parseFloat(selectedService?.price).toFixed(2)})</span>
                </div>
                <div className="flex justify-between border-b border-[#D5C9B3] pb-3">
                  <span className="text-[#5C4D44] font-bold">Date & Time:</span>
                  <span className="font-black text-[#2C221E]">{selectedDate} at {selectedSlot?.time}</span>
                </div>
                <div className="flex justify-between border-b border-[#D5C9B3] pb-3">
                  <span className="text-[#5C4D44] font-bold">Customer:</span>
                  <span className="font-black text-[#2C221E]">{customer.first_name} {customer.last_name} ({customer.phone})</span>
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-[#D5C9B3]">
                <button 
                  type="button" 
                  onClick={() => navigateStep(4)} 
                  className="px-5 py-3 bg-[#E2D4BF] hover:bg-[#D9C6AC] text-[#2C221E] font-black rounded-xl text-xs uppercase tracking-wider border border-[#C5B39B]"
                >
                  ⬅ Back
                </button>
                <button 
                  type="button" 
                  onClick={handleConfirmBooking} 
                  disabled={loading} 
                  className="px-8 py-3.5 bg-[#C87A1E] hover:bg-[#B36B15] text-[#F4EFE6] font-black rounded-xl text-sm shadow-xl shadow-[#C87A1E]/25 border-2 border-[#A15F10] uppercase tracking-wider"
                >
                  Confirm Appointment Booking ✓
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* STEP 7: Booking Confirmation Page */}
      {step === 7 && bookingResult && (
        <div className="bg-[#EAE3D2] border-2 border-[#15803D] rounded-3xl p-8 text-center space-y-6 shadow-2xl">
          <div className="w-16 h-16 bg-[#DCFCE7] text-[#15803D] rounded-full flex items-center justify-center font-black text-3xl mx-auto border-2 border-[#86EFAC]">
            ✓
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-black text-[#2C221E]">Appointment Confirmed!</h2>
            <p className="text-[#C87A1E] font-mono font-black text-lg">Appointment #: {bookingResult.appointment_number}</p>
          </div>

          <div className="bg-[#F4EFE6] border-2 border-[#CFC3B0] rounded-2xl p-6 max-w-md mx-auto text-left text-sm space-y-3">
            <div className="flex justify-between"><span className="text-[#5C4D44] font-bold">Customer:</span><span className="font-black text-[#2C221E]">{bookingResult.customer_name}</span></div>
            <div className="flex justify-between"><span className="text-[#5C4D44] font-bold">Master Barber:</span><span className="font-black text-[#C87A1E]">{bookingResult.master_name}</span></div>
            <div className="flex justify-between"><span className="text-[#5C4D44] font-bold">Service:</span><span className="font-black text-[#2C221E]">{bookingResult.service_name}</span></div>
            <div className="flex justify-between"><span className="text-[#5C4D44] font-bold">Date:</span><span className="font-black text-[#2C221E]">{bookingResult.date}</span></div>
            <div className="flex justify-between"><span className="text-[#5C4D44] font-bold">Time:</span><span className="font-black text-[#2C221E]">{bookingResult.time}</span></div>
            <div className="flex justify-between border-t border-[#D5C9B3] pt-3"><span className="text-[#5C4D44] font-bold">Total Price:</span><span className="font-black text-[#15803D] text-base">{bookingResult.price}</span></div>
          </div>

          <p className="text-xs text-[#5C4D44] font-medium">A confirmation email has been dispatched to your email address.</p>

          <div className="pt-4">
            <a href="/" className="inline-block px-8 py-3.5 bg-[#2C221E] hover:bg-[#1C1613] text-[#F4EFE6] font-black rounded-xl text-xs uppercase tracking-wider">
              Return to Home Page
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center"><LoadingSpinner message="Loading Barber Appointment Engine..." /></div>}>
      <BookingContent />
    </Suspense>
  );
}
