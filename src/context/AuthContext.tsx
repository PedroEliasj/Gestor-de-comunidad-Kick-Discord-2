import { createContext, useContext, useState, ReactNode } from 'react';
import { User, mockUsers } from '../data/mockData';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => boolean;
  loginAsStaff: () => void;
  loginWithDiscord: () => void;
  loginWithKick: () => void;
  register: (email: string, password: string, name: string) => boolean;
  logout: () => void;
  updateProfile: (name: string, avatar: string) => void;
  changePassword: (newPassword: string) => void;
  users: User[];
  updateUserRole: (userId: string, newRole: 'User' | 'Staff' | 'Admin') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(mockUsers);

  const login = (email: string, password: string): boolean => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      setUsers(prev => prev.map(u => u.id === user.id ? { ...u, isConnected: true } : u));
      return true;
    }
    return false;
  };

  const loginAsStaff = () => {
    const staffUser = users.find(u => u.role === 'Staff') || users.find(u => u.role === 'Admin');
    if (staffUser) {
      setCurrentUser(staffUser);
      setUsers(prev => prev.map(u => u.id === staffUser.id ? { ...u, isConnected: true } : u));
    }
  };

  const loginWithDiscord = () => {
    const newUser: User = {
      id: Date.now().toString(),
      email: 'discord.user@gestor.com',
      password: '',
      role: 'User',
      name: 'Usuario Discord',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Discord',
      isConnected: true
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
  };

  const loginWithKick = () => {
    const newUser: User = {
      id: Date.now().toString(),
      email: 'kick.user@gestor.com',
      password: '',
      role: 'User',
      name: 'Usuario Kick',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kick',
      isConnected: true
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
  };

  const register = (email: string, password: string, name: string): boolean => {
    const exists = users.find(u => u.email === email);
    if (exists) return false;

    const newUser: User = {
      id: Date.now().toString(),
      email,
      password,
      role: 'User',
      name,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      isConnected: true
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    if (currentUser) {
      setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, isConnected: false } : u));
    }
    setCurrentUser(null);
  };

  const updateProfile = (name: string, avatar: string) => {
    if (currentUser) {
      const updated = { ...currentUser, name, avatar };
      setCurrentUser(updated);
      setUsers(prev => prev.map(u => u.id === currentUser.id ? updated : u));
    }
  };

  const changePassword = (newPassword: string) => {
    if (currentUser) {
      const updated = { ...currentUser, password: newPassword };
      setCurrentUser(updated);
      setUsers(prev => prev.map(u => u.id === currentUser.id ? updated : u));
    }
  };

  const updateUserRole = (userId: string, newRole: 'User' | 'Staff' | 'Admin') => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    if (currentUser?.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, role: newRole } : null);
    }
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      login,
      loginAsStaff,
      loginWithDiscord,
      loginWithKick,
      register,
      logout,
      updateProfile,
      changePassword,
      users,
      updateUserRole
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
