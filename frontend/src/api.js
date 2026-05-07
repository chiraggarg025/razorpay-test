export const BASE_URL = import.meta.env.VITE_API_BASE || "http://localhost:8000";
const jsonHeaders = { "Content-Type": "application/json" };

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: jsonHeaders,
    ...options,
  });
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "API request failed");
  }
  return response.json();
}

export function getSites() {
  return request("/sites");
}

export function createSite(body) {
  return request("/sites", { method: "POST", body: JSON.stringify(body) });
}

export function updateSite(siteId, body) {
  return request(`/sites/${siteId}`, { method: "PUT", body: JSON.stringify(body) });
}

export function deleteSite(siteId) {
  return request(`/sites/${siteId}`, { method: "DELETE" });
}

export function getPagesForSite(siteId) {
  return request(`/sites/${siteId}/pages`);
}

export function createPage(siteId, body) {
  return request(`/sites/${siteId}/pages`, { method: "POST", body: JSON.stringify(body) });
}

export function getPage(pageId) {
  return request(`/pages/${pageId}`);
}

export function updatePage(pageId, body) {
  return request(`/pages/${pageId}`, { method: "PUT", body: JSON.stringify(body) });
}

export function deletePage(pageId) {
  return request(`/pages/${pageId}`, { method: "DELETE" });
}
