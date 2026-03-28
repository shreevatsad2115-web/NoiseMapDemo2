import type { User } from '../context/AppContext';

export async function apiSignup(username: string, email: string, password: string): Promise<{ token: string; user: User }> {
  const res = await fetch('/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password }),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.error ?? 'Signup failed');
  return json;
}

export async function apiLogin(email: string, password: string): Promise<{ token: string; user: User }> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.error ?? 'Login failed');
  return json;
}

export async function apiGetMe(token: string): Promise<User> {
  const res = await fetch('/api/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const json = await res.json();
  if (!json.success) throw new Error('Session expired');
  return json.user;
}
