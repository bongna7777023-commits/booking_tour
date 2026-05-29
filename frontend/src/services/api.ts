const API_BASE = '/api';

function getToken(): string | null {
  return localStorage.getItem('auth_token');
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message =
      errorData.message ||
      errorData.errors?.[Object.keys(errorData.errors || {})[0]]?.[0] ||
      'Something went wrong';
    throw new Error(message);
  }

  return response.json();
}

export const auth = {
  register(data: { name: string; email: string; password: string; password_confirmation: string }) {
    return request<{ user: { id: number; name: string; email: string }; token: string }>('/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  login(data: { email: string; password: string }) {
    return request<{ user: { id: number; name: string; email: string }; token: string }>('/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  logout() {
    return request<{ message: string }>('/logout', { method: 'POST' });
  },

  user() {
    return request<{ id: number; name: string; email: string }>('/user');
  },
};
