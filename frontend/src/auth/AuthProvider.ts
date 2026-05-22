import { createContext } from 'react';

export type RoleKey = 'hr_admin' | 'department_admin' | 'employee';

export interface UserProfile {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  role: { key: RoleKey; name: string };
  department?: { id: number; name: string };
}

export interface UserContextValue {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
}

export const UserContext = createContext<UserContextValue>({ user: null, setUser: () => {} });
