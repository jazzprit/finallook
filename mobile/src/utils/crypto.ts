// Base64 & Obscuration Helpers for Master Barber ID encryption
export function encryptId(id: number | string): string {
  if (!id) return '';
  try {
    const rawStr = JSON.stringify({ id: Number(id), v: 1, salt: 'fl_barber_2026' });
    // URL-safe base64 encoding simulation
    const encoded = btoa(rawStr);
    return encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch (e) {
    return String(id);
  }
}

export function decryptId(token?: string | null): number | null {
  if (!token) return null;
  
  // If it's already a direct numeric string
  if (/^\d+$/.test(token)) {
    return parseInt(token, 10);
  }

  try {
    let base64 = token.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    const decodedStr = atob(base64);
    const parsed = JSON.parse(decodedStr);
    if (parsed && parsed.id) {
      return Number(parsed.id);
    }
  } catch (e) {
    // Fallback to numeric parsing
    const num = parseInt(token, 10);
    return isNaN(num) ? null : num;
  }
  return null;
}
