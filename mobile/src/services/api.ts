import { Platform } from 'react-native';

// For local testing on Android Emulator (10.0.2.2) vs iOS / Physical Device (localhost or IP)
const BASE_URL = Platform.OS === 'android' 
  ? 'http://10.0.2.2:8000/api/v1/public' 
  : 'http://localhost:8000/api/v1/public';

export async function fetchMasters() {
  try {
    const res = await fetch(`${BASE_URL}/masters`);
    return res.ok ? await res.json() : [];
  } catch (e) {
    console.log('API Error fetching masters:', e);
    return [];
  }
}

export async function fetchServices() {
  try {
    const res = await fetch(`${BASE_URL}/services`);
    return res.ok ? await res.json() : [];
  } catch (e) {
    console.log('API Error fetching services:', e);
    return [];
  }
}

export async function fetchReviews() {
  try {
    const res = await fetch(`${BASE_URL}/reviews`);
    return res.ok ? await res.json() : { average_rating: 5.0, total_reviews: 0, reviews: [] };
  } catch (e) {
    console.log('API Error fetching reviews:', e);
    return { average_rating: 5.0, total_reviews: 0, reviews: [] };
  }
}

export async function fetchSettings() {
  try {
    const res = await fetch(`${BASE_URL}/settings`);
    return res.ok ? await res.json() : {};
  } catch (e) {
    console.log('API Error fetching settings:', e);
    return {};
  }
}

export async function fetchStoreHours() {
  try {
    const res = await fetch(`${BASE_URL}/store-hours`);
    return res.ok ? await res.json() : [];
  } catch (e) {
    console.log('API Error fetching store hours:', e);
    return [];
  }
}

export async function fetchAvailability(serviceId: number, date: string, masterId: number) {
  try {
    const res = await fetch(`${BASE_URL}/availability?service_id=${serviceId}&date=${date}&master_id=${masterId}`);
    return res.ok ? await res.json() : { available: false, slots: [] };
  } catch (e) {
    console.log('API Error checking availability:', e);
    return { available: false, slots: [] };
  }
}

export async function submitAppointment(payload: any) {
  const res = await fetch(`${BASE_URL}/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function submitContactMessage(payload: any) {
  const res = await fetch(`${BASE_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function submitCustomerReview(payload: any) {
  const res = await fetch(`${BASE_URL}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}
