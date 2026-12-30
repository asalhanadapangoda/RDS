import { useCallback, useEffect, useState } from 'react';
import { hasPermission } from '@rds/shared';
import apiClient from '../lib/apiClient.js';
import { AdminAuthContext } from './useAdminAuth.js';

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshMe = useCallback(async () => {
    try {
      const res = await apiClient.get('/auth/me');
      setUser(res.data?.data?.user || null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiClient
      .get('/auth/me')
      .then((res) => {
        if (active) setUser(res.data?.data?.user || null);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials) => {
    const res = await apiClient.post('/auth/login', credentials);
    const nextUser = res.data?.data?.user || null;
    setUser(nextUser);
    return nextUser;
  };

  const logout = async () => {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      setUser(null);
    }
  };

  const can = (permission) => Boolean(user && hasPermission(user.role, permission));

  return (
    <AdminAuthContext.Provider value={{ user, loading, login, logout, can, refreshMe }}>
      {children}
    </AdminAuthContext.Provider>
  );
}
