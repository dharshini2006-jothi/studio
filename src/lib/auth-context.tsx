'use client';

import React, { createContext, useContext, useState, ReactNode, useMemo, useEffect } from 'react';
import type { User, UserRole } from '@/lib/types';
import { users } from '@/lib/data';

type AuthContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
  role: UserRole | null;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Set a default user on initial load (client-side only)
    const defaultUser = users.find(u => u.role === 'student');
    if (defaultUser) {
      setUser(defaultUser);
    }
  }, []);

  const role = useMemo(() => user?.role || null, [user]);

  const value = { user, setUser, role };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
