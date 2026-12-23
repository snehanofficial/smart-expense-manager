import { createAuthClient } from 'better-auth/react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export const authClient = createAuthClient({
  baseURL: API_BASE_URL.replace(/\/$/, ''),
  fetchOptions: {
    credentials: 'include',
  },
});

export const { useSession, signIn, signUp, signOut, getSession } = authClient;
