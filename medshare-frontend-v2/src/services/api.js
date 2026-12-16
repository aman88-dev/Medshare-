const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new Error('Cannot connect to the MedShare server. Please try again.');
  }

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const detail = payload.detail || payload.message || `Request failed (${response.status})`;
    throw new Error(
      typeof detail === 'string' ? detail : 'The API rejected this request.'
    );
  }

  return payload;
}

export const api = {
  getState: () => request('/api/state'),

  createDonation: (data) =>
    request('/api/donations', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  reviewDonation: (donationId, status) =>
    request(`/api/donations/${encodeURIComponent(donationId)}/review`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  createRequest: (data) =>
    request('/api/requests', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  resetDemo: () =>
    request('/api/demo/reset', {
      method: 'POST',
    }),
};
