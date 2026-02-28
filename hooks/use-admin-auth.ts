import { useState, useCallback } from 'react';

export interface AdminUser {
  username: string;
  token: string;
}

export function useAdminAuth() {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (username: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Login failed');
      }

      const data = await response.json();
      setAdmin({
        username: data.username,
        token: data.token,
      });

      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
      });
    } catch (err) {
      console.error('[v0] Logout error:', err);
    } finally {
      setAdmin(null);
      setError(null);
    }
  }, []);

  const isAuthenticated = admin !== null;

  return {
    admin,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
  };
}
