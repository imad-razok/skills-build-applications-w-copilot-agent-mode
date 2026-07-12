const getApiBaseUrl = (resource) => {
  const codespaceName = (import.meta.env.VITE_CODESPACE_NAME || '').trim();
  const fallbackBaseUrl = 'http://localhost:8000';
  const baseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : fallbackBaseUrl;

  return `${baseUrl}/api/${resource}/`;
};

const normalizeItems = (payload) => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (payload && typeof payload === 'object') {
    if (Array.isArray(payload.items)) {
      return payload.items;
    }

    if (Array.isArray(payload.results)) {
      return payload.results;
    }

    if (Array.isArray(payload.data)) {
      return payload.data;
    }
  }

  return [];
};

export const fetchResource = async (resource) => {
  const endpoint = getApiBaseUrl(resource);
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(`Unable to load ${resource}`);
  }

  const payload = await response.json();
  return normalizeItems(payload);
};

export const getApiBaseUrlForDisplay = (resource) => getApiBaseUrl(resource);
