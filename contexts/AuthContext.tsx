import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  role: 'admin' | 'operator' | 'user';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isOperator: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 预设的运营人员账户（在实际应用中应该使用更安全的方式）
const OPERATOR_CREDENTIALS = {
  username: 'operator',
  password: 'fluminer2025'
};

const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin2025'
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // 从localStorage恢复用户会话
    const savedUser = localStorage.getItem('fluminer_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // 模拟API调用延迟
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const adminUser: User = {
        id: '1',
        username: 'admin',
        role: 'admin'
      };
      setUser(adminUser);
      localStorage.setItem('fluminer_user', JSON.stringify(adminUser));
      return true;
    }

    if (username === OPERATOR_CREDENTIALS.username && password === OPERATOR_CREDENTIALS.password) {
      const operatorUser: User = {
        id: '2',
        username: 'operator',
        role: 'operator'
      };
      setUser(operatorUser);
      localStorage.setItem('fluminer_user', JSON.stringify(operatorUser));
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fluminer_user');
  };

  const isAuthenticated = !!user;
  const isOperator = user?.role === 'operator' || user?.role === 'admin';

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isOperator,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};