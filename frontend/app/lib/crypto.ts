/**
 * Encryption & Decryption helper for URL IDs
 * Encrypts numerical IDs (e.g., master_id 6 -> "eyJpZCI6NiwidiI6MSwic2FsdCI6ImZsX2JhcmJlcl8yMDI2In0")
 */
export function encryptId(id: number | string): string {
  if (id === null || id === undefined || id === '') return '';
  const payload = JSON.stringify({ id: Number(id), v: 1, salt: 'fl_barber_2026' });
  try {
    if (typeof window !== 'undefined') {
      return btoa(payload).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    return Buffer.from(payload).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch (e) {
    return String(id);
  }
}

export function decryptId(token: string | null): number | null {
  if (!token) return null;
  // Backward compatibility: If plain integer ID is passed, return it
  if (!isNaN(Number(token))) return Number(token);
  try {
    let base64 = token.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }
    const decoded = typeof window !== 'undefined' 
      ? atob(base64) 
      : Buffer.from(base64, 'base64').toString('utf-8');
    const data = JSON.parse(decoded);
    return data.id ? Number(data.id) : null;
  } catch (e) {
    return null;
  }
}
