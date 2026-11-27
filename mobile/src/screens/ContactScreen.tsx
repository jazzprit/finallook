import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS } from '../theme';
import { fetchSettings, fetchStoreHours, submitContactMessage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function ContactScreen() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [storeHours, setStoreHours] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    Promise.all([fetchSettings(), fetchStoreHours()])
      .then(([settingsData, hoursData]) => {
        setSettings(settingsData);
        setStoreHours(hoursData);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.subject || !form.message) {
      setErrorMsg('Please complete all required fields (*).');
      return;
    }

    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');

    submitContactMessage(form)
      .then(data => {
        setSubmitting(false);
        if (data.success !== false) {
          setSuccessMsg(data.message || 'Thank you for contacting Final Look Barbershop! We will respond within 24 hours.');
          setForm({ name: '', email: '', phone: '', subject: '', message: '' });
        } else {
          setErrorMsg(data.message || 'Could not submit contact inquiry.');
        }
      })
      .catch(() => {
        setSubmitting(false);
        setErrorMsg('Network error submitting contact inquiry.');
      });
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
  const infoEmail = settings.info_email || settings.business_email || 'info@finallookbarbers.com';

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingSpinner message="Loading Store Information..." />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerTitleBox}>
        <Text style={styles.headerSub}>GET IN TOUCH</Text>
        <Text style={styles.headerTitle}>Contact {storeName}</Text>
      </View>

      {/* 1. Contact Details */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Visit Our Barber Shop</Text>

        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>📍</Text>
          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Address</Text>
            <Text style={styles.infoVal}>{storeAddress}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>📞</Text>
          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Phone Number</Text>
            <Text style={styles.infoVal}>{storePhone}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoIcon}>✉️</Text>
          <View style={styles.infoCol}>
            <Text style={styles.infoLabel}>Info Email</Text>
            <Text style={styles.infoVal}>{infoEmail}</Text>
          </View>
        </View>
      </View>

      {/* 2. Store Hours Schedule */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Weekly Store Hours (Live DB)</Text>

        <View style={styles.hoursRow}><Text style={styles.dayText}>Monday</Text><Text style={styles.hoursText}>{getFormattedDayHours(1)}</Text></View>
        <View style={styles.hoursRow}><Text style={styles.dayText}>Tuesday</Text><Text style={styles.hoursText}>{getFormattedDayHours(2)}</Text></View>
        <View style={styles.hoursRow}><Text style={styles.dayText}>Wednesday</Text><Text style={styles.hoursText}>{getFormattedDayHours(3)}</Text></View>
        <View style={styles.hoursRow}><Text style={styles.dayText}>Thursday</Text><Text style={styles.hoursText}>{getFormattedDayHours(4)}</Text></View>
        <View style={styles.hoursRow}><Text style={styles.dayText}>Friday</Text><Text style={styles.hoursText}>{getFormattedDayHours(5)}</Text></View>
        <View style={styles.hoursRow}><Text style={styles.dayText}>Saturday</Text><Text style={styles.hoursText}>{getFormattedDayHours(6)}</Text></View>
        <View style={styles.hoursRow}><Text style={styles.dayText}>Sunday</Text><Text style={[styles.hoursText, { color: COLORS.primaryAmber }]}>{getFormattedDayHours(0)}</Text></View>
      </View>

      {/* 3. Send Us a Message Form */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Send Us a Message</Text>

        {successMsg ? (
          <View style={styles.successBox}>
            <Text style={styles.successTitle}>✓ Message Received!</Text>
            <Text style={styles.successText}>{successMsg}</Text>
          </View>
        ) : null}

        {errorMsg ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>⚠️ {errorMsg}</Text>
          </View>
        ) : null}

        <Text style={styles.inputLabel}>Full Name *</Text>
        <TextInput 
          style={styles.input}
          value={form.name}
          onChangeText={t => setForm({...form, name: t})}
          placeholder="e.g. John Smith"
          placeholderTextColor={COLORS.textMuted}
        />

        <Text style={styles.inputLabel}>Email Address *</Text>
        <TextInput 
          style={styles.input}
          value={form.email}
          onChangeText={t => setForm({...form, email: t})}
          placeholder="john@example.com"
          keyboardType="email-address"
          placeholderTextColor={COLORS.textMuted}
        />

        <Text style={styles.inputLabel}>Phone Number</Text>
        <TextInput 
          style={styles.input}
          value={form.phone}
          onChangeText={t => setForm({...form, phone: t})}
          placeholder="(236) 869-0052"
          keyboardType="phone-pad"
          placeholderTextColor={COLORS.textMuted}
        />

        <Text style={styles.inputLabel}>Subject *</Text>
        <TextInput 
          style={styles.input}
          value={form.subject}
          onChangeText={t => setForm({...form, subject: t})}
          placeholder="General Inquiry"
          placeholderTextColor={COLORS.textMuted}
        />

        <Text style={styles.inputLabel}>Your Message *</Text>
        <TextInput 
          style={[styles.input, { height: 90 }]}
          value={form.message}
          onChangeText={t => setForm({...form, message: t})}
          placeholder="How can our barbers help you?"
          multiline
          placeholderTextColor={COLORS.textMuted}
        />

        <TouchableOpacity 
          style={[styles.submitBtn, submitting && styles.disabledBtn]} 
          onPress={handleSubmit}
          disabled={submitting}
          activeOpacity={0.85}
        >
          {submitting ? (
            <ActivityIndicator color={COLORS.textLight} size="small" />
          ) : (
            <Text style={styles.submitBtnText}>SEND MESSAGE</Text>
          )}
        </TouchableOpacity>
      </View>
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
    gap: 16,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleBox: {
    alignItems: 'center',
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
  card: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderRadius: 20,
    padding: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  infoIcon: {
    fontSize: 20,
  },
  infoCol: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: '900',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
  },
  infoVal: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textDark,
    marginTop: 1,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
  },
  dayText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  hoursText: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  successBox: {
    backgroundColor: COLORS.chipBg,
    borderWidth: 1,
    borderColor: COLORS.primaryAmber,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  successTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  successText: {
    fontSize: 11,
    color: COLORS.textDark,
    marginTop: 4,
  },
  errorBox: {
    backgroundColor: COLORS.errorBg,
    borderWidth: 1,
    borderColor: COLORS.errorText,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.errorText,
  },
  inputLabel: {
    fontSize: 10,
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
  submitBtn: {
    backgroundColor: COLORS.primaryAmber,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.primaryBorder,
  },
  submitBtnText: {
    color: COLORS.textLight,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  disabledBtn: {
    opacity: 0.5,
  },
});
