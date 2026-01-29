import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'free' | 'starter' | 'business' | 'enterprise';
  isNewUser: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => void;
  upgradePlan: (plan: User['plan']) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('dct_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const signInWithGoogle = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const existingUser = localStorage.getItem('dct_user');
    const isNewUser = !existingUser;
    
    const mockUser: User = existingUser ? JSON.parse(existingUser) : {
      id: 'user_' + Math.random().toString(36).substr(2, 9),
      name: 'Maria Silva',
      email: 'maria.silva@empresa.com.br',
      avatar: 'https://ui-avatars.com/api/?name=Maria+Silva&background=22c55e&color=fff',
      plan: 'free',
      isNewUser: true,
    };
    
    if (isNewUser) {
      mockUser.isNewUser = true;
    } else {
      mockUser.isNewUser = false;
    }
    
    setUser(mockUser);
    localStorage.setItem('dct_user', JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('dct_user');
  };

  const upgradePlan = (plan: User['plan']) => {
    if (user) {
      const updatedUser = { ...user, plan, isNewUser: false };
      setUser(updatedUser);
      localStorage.setItem('dct_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signInWithGoogle, signOut, upgradePlan }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
