const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export async function checkMessage(text, language = 'en') {
  const response = await fetch(`${API_BASE}/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, language }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || err.error || `Request failed (${response.status})`);
  }

  return response.json();
}
