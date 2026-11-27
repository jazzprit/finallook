import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Image,
  StyleSheet, 
  Alert 
} from 'react-native';
import { COLORS } from '../theme';
import { fetchMasters, fetchServices, fetchAvailability, submitAppointment } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function BookScreen({ route, navigation }: any) {
  const preSelectedMasterId = route.params?.master_id;
  const preSelectedServiceId = route.params?.service_id;

  const [step, setStep] = useState(1);
  const [masters, setMasters] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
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

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [bookingResult, setBookingResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const navigateStep = (targetStep: number) => {
    setErrorMsg('');
    setStep(targetStep);
  };

  useEffect(() => {
    Promise.all([fetchMasters(), fetchServices()])
      .then(([mastersData, servicesData]) => {
        setMasters(mastersData);
        setServices(servicesData);
        setLoading(false);

        if (mastersData.length > 0) {
          if (preSelectedMasterId) {
            const matched = mastersData.find((m: any) => m.id == preSelectedMasterId);
            if (matched) setSelectedMaster(matched);
            else setSelectedMaster(mastersData[0]);
          } else {
            setSelectedMaster(mastersData[0]);
          }
        }

        if (preSelectedServiceId && servicesData.length > 0) {
          const matched = servicesData.find((s: any) => s.id == preSelectedServiceId);
          if (matched) setSelectedService(matched);
        }
      })
      .catch(() => setLoading(false));
  }, [preSelectedMasterId, preSelectedServiceId]);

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
      setActionLoading(true);
      setErrorMsg('');
      setIsDateOpen(true);
      setDateClosedReason('');
      setSelectedSlot(null);

      fetchAvailability(selectedService.id, selectedDate, selectedMaster.id)
        .then(data => {
          setActionLoading(false);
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
          setActionLoading(false);
          setAvailableSlots([]);
          setIsDateOpen(false);
          setDateClosedReason('Error checking date availability.');
        });
    }
  }, [selectedMaster, selectedService, selectedDate]);

  const handleConfirmBooking = () => {
    if (!selectedMaster || !selectedService || !selectedDate || !selectedSlot || !customer.first_name || !customer.email || !customer.phone) {
      setErrorMsg('Please fill in all required contact details.');
      return;
    }

    setActionLoading(true);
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

    submitAppointment(payload)
      .then(data => {
        setActionLoading(false);
        if (data.success) {
          setBookingResult(data.appointment);
          navigateStep(7);
        } else {
          setErrorMsg(data.message || 'Failed to process appointment.');
        }
      })
      .catch(() => {
        setActionLoading(false);
        setErrorMsg('Network error. Could not connect to API server.');
      });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner message="Initializing Booking Engine..." />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerTitleBox}>
        <Text style={styles.headerSub}>ONLINE APPOINTMENT ENGINE</Text>
        <Text style={styles.headerTitle}>Book Barber Service</Text>
      </View>

      {/* Step Indicator Pills */}
      {step < 7 && (
        <View style={styles.stepBar}>
          {[1, 2, 3, 4, 5].map((n) => (
            <TouchableOpacity 
              key={n} 
              onPress={() => navigateStep(n)} 
              style={[styles.stepPill, step >= n ? styles.activeStepPill : styles.inactiveStepPill]}
            >
              <Text style={[styles.stepPillText, step >= n ? styles.activeStepPillText : styles.inactiveStepPillText]}>
                {n}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Error Message */}
      {errorMsg ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>⚠️ {errorMsg}</Text>
        </View>
      ) : null}

      {/* STEP 1: Select Master Barber */}
      {step === 1 && (
        <View style={styles.card}>
          <Text style={styles.stepTitle}>Step 1: Select Master Barber</Text>

          {masters.map((m: any) => (
            <TouchableOpacity 
              key={m.id}
              style={[styles.optionCard, selectedMaster?.id === m.id && styles.selectedOptionCard]}
              onPress={() => { setSelectedMaster(m); setErrorMsg(''); }}
              activeOpacity={0.8}
            >
              <View style={[styles.masterAvatar, { overflow: 'hidden' }]}>
                {m.photo ? (
                  <Image source={{ uri: m.photo }} style={{ width: '100%', height: '100%', borderRadius: 20 }} resizeMode="cover" />
                ) : (
                  <Text style={{ fontSize: 20 }}>👤</Text>
                )}
              </View>
              <View>
                <Text style={styles.optionTitle}>{m.full_name}</Text>
                <Text style={styles.optionSub}>{m.master_profile?.experience_years || 5}+ Years Experience</Text>
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity 
            style={[styles.nextBtn, !selectedMaster && styles.disabledBtn]} 
            onPress={() => navigateStep(2)}
            disabled={!selectedMaster}
          >
            <Text style={styles.btnText}>NEXT: CHOOSE SERVICE ➔</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* STEP 2: Select Services Provided */}
      {step === 2 && (
        <View style={styles.card}>
          <Text style={styles.stepTitle}>Step 2: Service Offered by {selectedMaster?.full_name}</Text>

          {filteredServices.map((s: any) => (
            <TouchableOpacity 
              key={s.id}
              style={[styles.optionCard, selectedService?.id === s.id && styles.selectedOptionCard]}
              onPress={() => { setSelectedService(s); setErrorMsg(''); }}
              activeOpacity={0.8}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.optionTitle}>{s.name}</Text>
                <Text style={styles.optionSub}>{s.duration_minutes} Mins Duration</Text>
              </View>
              <Text style={styles.optionPrice}>${parseFloat(s.price).toFixed(2)}</Text>
            </TouchableOpacity>
          ))}

          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigateStep(1)}>
              <Text style={styles.backBtnText}>⬅ BACK</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.nextBtnHalf, !selectedService && styles.disabledBtn]} 
              onPress={() => navigateStep(3)}
              disabled={!selectedService}
            >
              <Text style={styles.btnText}>NEXT ➔</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* STEP 3: Date & Available Time Slots */}
      {step === 3 && (
        <View style={styles.card}>
          <Text style={styles.stepTitle}>Step 3: Appointment Date & Available Time</Text>
          <Text style={styles.fieldLabel}>Selected Date: {selectedDate}</Text>

          {actionLoading ? (
            <LoadingSpinner message="Checking available time slots..." />
          ) : !isDateOpen ? (
            <View style={styles.closedBox}>
              <Text style={styles.closedTitle}>⚠️ Barber Closed on {selectedDate}</Text>
              <Text style={styles.closedText}>{dateClosedReason}</Text>
            </View>
          ) : (
            <View style={styles.slotsGrid}>
              {availableSlots.length === 0 ? (
                <Text style={styles.noSlotsText}>No open time slots available on this date.</Text>
              ) : (
                availableSlots.map((slot: any, idx: number) => (
                  <TouchableOpacity
                    key={idx}
                    style={[styles.slotBtn, selectedSlot?.time === slot.time && styles.selectedSlotBtn]}
                    onPress={() => { setSelectedSlot(slot); setErrorMsg(''); }}
                  >
                    <Text style={[styles.slotText, selectedSlot?.time === slot.time && styles.selectedSlotText]}>
                      {slot.time}
                    </Text>
                  </TouchableOpacity>
                ))
              )}
            </View>
          )}

          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigateStep(2)}>
              <Text style={styles.backBtnText}>⬅ BACK</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.nextBtnHalf, (!selectedSlot || !isDateOpen) && styles.disabledBtn]} 
              onPress={() => navigateStep(4)}
              disabled={!selectedSlot || !isDateOpen}
            >
              <Text style={styles.btnText}>NEXT ➔</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* STEP 4: Customer Details Inputs */}
      {step === 4 && (
        <View style={styles.card}>
          <Text style={styles.stepTitle}>Step 4: Your Contact Details</Text>

          <Text style={styles.inputLabel}>First Name *</Text>
          <TextInput 
            style={styles.input}
            value={customer.first_name}
            onChangeText={t => setCustomer({...customer, first_name: t})}
            placeholder="John"
            placeholderTextColor={COLORS.textMuted}
          />

          <Text style={styles.inputLabel}>Last Name *</Text>
          <TextInput 
            style={styles.input}
            value={customer.last_name}
            onChangeText={t => setCustomer({...customer, last_name: t})}
            placeholder="Smith"
            placeholderTextColor={COLORS.textMuted}
          />

          <Text style={styles.inputLabel}>Email Address *</Text>
          <TextInput 
            style={styles.input}
            value={customer.email}
            onChangeText={t => setCustomer({...customer, email: t})}
            placeholder="john@example.com"
            keyboardType="email-address"
            placeholderTextColor={COLORS.textMuted}
          />

          <Text style={styles.inputLabel}>Phone Number *</Text>
          <TextInput 
            style={styles.input}
            value={customer.phone}
            onChangeText={t => setCustomer({...customer, phone: t})}
            placeholder="(236) 869-0052"
            keyboardType="phone-pad"
            placeholderTextColor={COLORS.textMuted}
          />

          <Text style={styles.inputLabel}>Notes / Haircut Instructions</Text>
          <TextInput 
            style={[styles.input, { height: 70 }]}
            value={customer.notes}
            onChangeText={t => setCustomer({...customer, notes: t})}
            placeholder="Style preferences..."
            multiline
            placeholderTextColor={COLORS.textMuted}
          />

          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigateStep(3)}>
              <Text style={styles.backBtnText}>⬅ BACK</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.nextBtnHalf, (!customer.first_name || !customer.email || !customer.phone) && styles.disabledBtn]} 
              onPress={() => navigateStep(5)}
              disabled={!customer.first_name || !customer.email || !customer.phone}
            >
              <Text style={styles.btnText}>REVIEW ➔</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* STEP 5: Confirm Booking */}
      {step === 5 && (
        <View style={styles.card}>
          <Text style={styles.stepTitle}>Step 5: Review & Confirm</Text>

          {actionLoading ? (
            <LoadingSpinner message="Securing Your Appointment Booking..." />
          ) : (
            <>
              <View style={styles.summaryBox}>
                <View style={styles.summaryRow}><Text style={styles.summaryKey}>Barber:</Text><Text style={styles.summaryVal}>{selectedMaster?.full_name}</Text></View>
                <View style={styles.summaryRow}><Text style={styles.summaryKey}>Service:</Text><Text style={styles.summaryVal}>{selectedService?.name}</Text></View>
                <View style={styles.summaryRow}><Text style={styles.summaryKey}>Duration/Price:</Text><Text style={styles.summaryPrice}>{selectedService?.duration_minutes} Mins (${parseFloat(selectedService?.price).toFixed(2)})</Text></View>
                <View style={styles.summaryRow}><Text style={styles.summaryKey}>Date & Time:</Text><Text style={styles.summaryVal}>{selectedDate} at {selectedSlot?.time}</Text></View>
                <View style={styles.summaryRow}><Text style={styles.summaryKey}>Customer:</Text><Text style={styles.summaryVal}>{customer.first_name} {customer.last_name}</Text></View>
              </View>

              <View style={styles.btnRow}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigateStep(4)}>
                  <Text style={styles.backBtnText}>⬅ BACK</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.nextBtnHalf} onPress={handleConfirmBooking}>
                  <Text style={styles.btnText}>CONFIRM ✓</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      )}

      {/* STEP 7: Confirmation Screen */}
      {step === 7 && bookingResult && (
        <View style={[styles.card, { borderColor: COLORS.successText }]}>
          <View style={styles.checkIconCircle}>
            <Text style={styles.checkIconText}>✓</Text>
          </View>
          <Text style={styles.confirmTitle}>Appointment Confirmed!</Text>
          <Text style={styles.confirmNumber}>Appointment #: {bookingResult.appointment_number}</Text>

          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}><Text style={styles.summaryKey}>Customer:</Text><Text style={styles.summaryVal}>{bookingResult.customer_name}</Text></View>
            <View style={styles.summaryRow}><Text style={styles.summaryKey}>Barber:</Text><Text style={styles.summaryVal}>{bookingResult.master_name}</Text></View>
            <View style={styles.summaryRow}><Text style={styles.summaryKey}>Service:</Text><Text style={styles.summaryVal}>{bookingResult.service_name}</Text></View>
            <View style={styles.summaryRow}><Text style={styles.summaryKey}>Date:</Text><Text style={styles.summaryVal}>{bookingResult.date}</Text></View>
            <View style={styles.summaryRow}><Text style={styles.summaryKey}>Time:</Text><Text style={styles.summaryVal}>{bookingResult.time}</Text></View>
            <View style={styles.summaryRow}><Text style={styles.summaryKey}>Total:</Text><Text style={styles.summaryPrice}>{bookingResult.price}</Text></View>
          </View>

          <TouchableOpacity style={styles.nextBtn} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.btnText}>RETURN TO HOME</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleBox: {
    alignItems: 'center',
    marginBottom: 16,
  },
  headerSub: {
    fontSize: 10,
    fontWeight: '900',
    color: COLORS.primaryAmber,
    letterSpacing: 2,
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  stepBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 16,
    padding: 8,
    marginBottom: 16,
  },
  stepPill: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeStepPill: {
    backgroundColor: COLORS.primaryAmber,
  },
  inactiveStepPill: {
    backgroundColor: COLORS.chipBg,
  },
  stepPillText: {
    fontSize: 12,
    fontWeight: '900',
  },
  activeStepPillText: {
    color: COLORS.textLight,
  },
  inactiveStepPillText: {
    color: COLORS.textMuted,
  },
  errorBox: {
    backgroundColor: COLORS.errorBg,
    borderWidth: 1,
    borderColor: COLORS.errorText,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: COLORS.errorText,
    fontSize: 12,
    fontWeight: '800',
  },
  card: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 20,
    padding: 16,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
    marginBottom: 16,
  },
  optionCard: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 2,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  selectedOptionCard: {
    backgroundColor: COLORS.chipBg,
    borderColor: COLORS.primaryAmber,
  },
  masterAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.chipBg,
    borderWidth: 1,
    borderColor: COLORS.primaryAmber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  masterAvatarText: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.primaryAmber,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  optionSub: {
    fontSize: 11,
    color: COLORS.primaryAmber,
    fontWeight: '800',
    marginTop: 2,
  },
  optionPrice: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.primaryAmber,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  backBtn: {
    flex: 1,
    backgroundColor: COLORS.chipBg,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.chipBorder,
  },
  backBtnText: {
    color: COLORS.textDark,
    fontSize: 12,
    fontWeight: '900',
  },
  nextBtn: {
    backgroundColor: COLORS.primaryAmber,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  nextBtnHalf: {
    flex: 1.5,
    backgroundColor: COLORS.primaryAmber,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  btnText: {
    color: COLORS.textLight,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  disabledBtn: {
    opacity: 0.5,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textDark,
    marginBottom: 12,
  },
  closedBox: {
    backgroundColor: COLORS.errorBg,
    borderRadius: 12,
    padding: 12,
    marginVertical: 10,
  },
  closedTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.errorText,
  },
  closedText: {
    fontSize: 11,
    color: COLORS.textDark,
    marginTop: 4,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 10,
  },
  noSlotsText: {
    fontSize: 12,
    color: COLORS.errorText,
    fontWeight: '800',
  },
  slotBtn: {
    width: '30%',
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  selectedSlotBtn: {
    backgroundColor: COLORS.primaryAmber,
    borderColor: COLORS.primaryBorder,
  },
  slotText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  selectedSlotText: {
    color: COLORS.textLight,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: COLORS.textDark,
    textTransform: 'uppercase',
    marginBottom: 4,
    marginTop: 8,
  },
  input: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 2,
    borderColor: COLORS.inputBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  summaryBox: {
    backgroundColor: COLORS.inputBg,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 14,
    padding: 14,
    marginVertical: 10,
    gap: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryKey: {
    fontSize: 12,
    color: COLORS.textMuted,
    fontWeight: '700',
  },
  summaryVal: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  summaryPrice: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.successText,
  },
  checkIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.successBg,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 8,
  },
  checkIconText: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.successText,
  },
  confirmTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
  },
  confirmNumber: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.primaryAmber,
    textAlign: 'center',
    marginBottom: 12,
  },
});
