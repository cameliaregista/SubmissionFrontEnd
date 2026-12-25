const BASE_URL = 'https://notes-api.dicoding.dev/v2';

async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const result = await response.json();
  if (!response.ok || result.status === 'fail') {
    throw new Error(result.message || 'Permintaan tidak dapat diproses.');
  }
  return result;
}

export const getActiveNotes = async () => {
  const result = await request('/notes');
  return result.data;
};

export const getArchivedNotes = async () => {
  const result = await request('/notes/archived');
  return result.data;
};

export const createNote = async ({ title, body }) =>
  request('/notes', {
    method: 'POST',
    body: JSON.stringify({ title, body }),
  });

export const deleteNote = async (id) =>
  request(`/notes/${encodeURIComponent(id)}`, { method: 'DELETE' });

export const archiveNote = async (id) =>
  request(`/notes/${encodeURIComponent(id)}/archive`, { method: 'POST' });

export const unarchiveNote = async (id) =>
  request(`/notes/${encodeURIComponent(id)}/unarchive`, { method: 'POST' });
