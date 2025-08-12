import React, { useState, useEffect } from 'react';
// يجب أن يتم تصدير هذه الأنواع من ملف '../types/auth'
// الأخطاء في الصورة تشير إلى أنها غير مصدرة
import { AuthContextType, ProfileType, Session, User } from '../types/auth';
import { AuthContext } from './AuthContext';

// تعريف مكون AuthProvider وتصديره
// يجب تحديد نوع props الأطفال
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // حالة المستخدم والملف الشخصي والجلسة
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // دالة تسجيل الدخول
  const login = async (email: string, password: string): Promise<void> => {
    setLoading(true);
    try {
      // هنا يجب أن يكون منطق تسجيل الدخول الفعلي باستخدام Supabase أو أي واجهة خلفية أخرى
      // على سبيل المثال:
      // const { data: authData, error } = await supabase.auth.signInWithPassword({ email, password });
    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  // دالة تسجيل الخروج
  const logout = async (): Promise<void> => {
    setLoading(true);
    try {
      // هنا يجب أن يكون منطق تسجيل الخروج الفعلي
      // على سبيل المثال:
      // await supabase.auth.signOut();
      setUser(null);
      setProfile(null);
      setSession(null);
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  // القيمة التي سيتم تمريرها للـ Context
  // تأكد من أن قيمة Context تحتوي على جميع الدوال والأنواع المطلوبة
  const value: AuthContextType = {
    user,
    profile,
    session,
    loading,
    // يجب إضافة دالة login إذا كانت مطلوبة في الـ Context
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
