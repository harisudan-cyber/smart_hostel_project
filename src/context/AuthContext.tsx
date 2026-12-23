import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Student, Parent, Warden } from '../types';
import { hmsApi } from '../services/api';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  studentProfile: Student | null;
  parentProfile: Parent | null;
  wardenProfile: Warden | null;
  isLoading: boolean;
  login: (identifier: string, password?: string) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: UserRole) => Promise<void>;
  refreshProfiles: () => Promise<void>;
  updateProfilePhoto: (photoUrl: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('hms_active_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [role, setRole] = useState<UserRole>(() => user?.role || 'admin');
  const [studentProfile, setStudentProfile] = useState<Student | null>(null);
  const [parentProfile, setParentProfile] = useState<Parent | null>(null);
  const [wardenProfile, setWardenProfile] = useState<Warden | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const refreshProfiles = async () => {
    if (!user) return;
    try {
      if (user.role === 'student') {
        const students = await hmsApi.getStudents();
        const std = students.find(s => s.userId === user.id || s.email === user.email || s.id === user.studentId);
        if (std) setStudentProfile(std);
      } else if (user.role === 'parent') {
        const students = await hmsApi.getStudents();
        const child = students.find(s => s.parentId === user.parentId || s.parentEmail === user.email);
        if (child) {
          setParentProfile({
            id: user.parentId || 'prt_101',
            userId: user.id,
            name: user.name,
            phone: user.phone,
            email: user.email,
            studentId: child.id,
            studentName: child.name,
            studentRegisterNo: child.registerNumber
          });
          setStudentProfile(child);
        }
      } else if (user.role === 'warden') {
        const wardens = await hmsApi.getWardens();
        const wdn = wardens.find(w => w.userId === user.id || w.email === user.email);
        if (wdn) setWardenProfile(wdn);
      }
    } catch (err) {
      console.error('Error loading profiles:', err);
    }
  };

  useEffect(() => {
    if (user) {
      localStorage.setItem('hms_active_user', JSON.stringify(user));
      setRole(user.role);
      refreshProfiles();
    } else {
      localStorage.removeItem('hms_active_user');
    }
  }, [user]);

  const login = async (identifier: string, password?: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const loggedUser = await hmsApi.login(identifier);
      if (loggedUser) {
        setUser(loggedUser);
        setRole(loggedUser.role);
        setIsLoading(false);
        return true;
      }
    } catch (err) {
      console.error('Login error', err);
    }
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    setStudentProfile(null);
    setParentProfile(null);
    setWardenProfile(null);
  };

  const switchRole = async (targetRole: UserRole) => {
    const users = await hmsApi.getUsers();
    const targetUser = users.find(u => u.role === targetRole);
    if (targetUser) {
      setUser(targetUser);
      setRole(targetRole);
    } else {
      console.warn(`No user with role "${targetRole}" found in Firestore yet.`);
    }
  };

  const updateProfilePhoto = async (newPhotoUrl: string) => {
    if (!user) return;
    const updatedUser = { ...user, profilePhoto: newPhotoUrl };
    setUser(updatedUser);
    localStorage.setItem('hms_active_user', JSON.stringify(updatedUser));

    if (user.role === 'student') {
      const students = await hmsApi.getStudents();
      const std = students.find(s => s.userId === user.id || s.email === user.email || s.id === user.studentId);
      if (std) {
        setStudentProfile({ ...std, profilePhoto: newPhotoUrl });
        try {
          await hmsApi.updateStudent(std.id, { profilePhoto: newPhotoUrl });
        } catch (e) {
          console.warn('Student update error:', e);
        }
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        studentProfile,
        parentProfile,
        wardenProfile,
        isLoading,
        login,
        logout,
        switchRole,
        refreshProfiles,
        updateProfilePhoto
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
