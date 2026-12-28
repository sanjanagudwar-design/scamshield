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

export async function fetchReports(riskLevel = 'ALL') {
  const query = riskLevel && riskLevel !== 'ALL' ? `?riskLevel=${encodeURIComponent(riskLevel)}` : '';
  const response = await fetch(`${API_BASE}/reports${query}`);
  if (!response.ok) {
    throw new Error(`Could not load community reports (${response.status})`);
  }
  return response.json();
}

export async function submitReport(text, category = '') {
  const response = await fetch(`${API_BASE}/reports`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, category }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.message || err.error || `Report submission failed (${response.status})`);
  }
  return response.json();
}
