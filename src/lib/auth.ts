import { api } from './api';

export type MeResponse = { authenticated: boolean; email?: string };

export async function me(): Promise<MeResponse> {
  const { data } = await api.get<MeResponse>('/auth/me');
  return data;
}

export async function signup(email: string, password: string) {
  const { data } = await api.post('/auth/signup', { email, password });
  return data; // may indicate "needsEmailConfirm"
}

export async function login(email: string, password: string) {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
}

export async function logout() {
  const { data } = await api.post('/auth/logout');
  return data;
}
