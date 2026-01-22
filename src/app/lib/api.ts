type HttpMethod = 'GET' | 'POST' | 'DELETE'

function getToken() {
  return localStorage.getItem('token') || ''
}

async function apiFetch<T>(path: string, options?: { method?: HttpMethod; body?: unknown; auth?: boolean }) {
  const method = options?.method ?? 'GET'
  const auth = options?.auth ?? false
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  const resp = await fetch(path, {
    method,
    headers,
    body: options?.body ? JSON.stringify(options.body) : undefined,
  })

  if (resp.status === 204) return undefined as T

  const data = await resp.json().catch(() => ({}))
  if (!resp.ok) {
    throw new Error(data?.error || `Request failed: ${resp.status}`)
  }
  return data as T
}

export const api = {
  auth: {
    login: (input: { email: string; password: string }) =>
      apiFetch<{ token: string; user: { name: string; email: string; businessType: string } }>(`/api/auth/login`, {
        method: 'POST',
        body: input,
      }),
    register: (input: { fullName: string; email: string; password: string; businessType: string }) =>
      apiFetch<{ token: string; user: { name: string; email: string; businessType: string } }>(`/api/auth/register`, {
        method: 'POST',
        body: input,
      }),
    me: () => apiFetch<{ name: string; email: string; businessType: string }>(`/api/auth/me`, { auth: true }),
  },
  jobs: {
    list: () => apiFetch<{ jobs: any[] }>(`/api/jobs`, { auth: true }),
    listAll: () => apiFetch<{ jobs: any[] }>(`/api/jobs/all`, { auth: true }),
    create: (input: { title: string; description: string; salary: string; location: string }) =>
      apiFetch<{ job: any }>(`/api/jobs`, { method: 'POST', body: input, auth: true }),
    remove: (id: string) => apiFetch<void>(`/api/jobs/${id}`, { method: 'DELETE', auth: true }),
  },
  news: {
    list: () => apiFetch<{ items: any[] }>(`/api/news`),
  },
  ai: {
    chat: (input: { message: string; language?: string }) =>
      apiFetch<{ reply: string }>(`/api/ai/chat`, { method: 'POST', body: input }),
  },
  consultants: {
    list: () => apiFetch<{ consultants: any[] }>(`/api/consultants`),
  },
}

