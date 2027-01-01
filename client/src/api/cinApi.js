
export async function getCompanyByCin(cin, { signal } = {}) {
  return request(`/api/cin/${encodeURIComponent(cin)}`, { signal });
}

export async function getCompanyByName(name, { signal } = {}) {
  return request(`/api/company?name=${encodeURIComponent(name)}`, { signal });
}

async function request(url, { signal } = {}) {
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok && response.status !== 404) {
    const error = new Error(data.message || 'The company lookup could not be completed.');
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return { ...data, statusCode: response.status };
}
