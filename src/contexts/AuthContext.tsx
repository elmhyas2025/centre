import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User as FirebaseUser, signInWithCustomToken, signInAnonymously, getAuth } from 'firebase/auth';
import { doc, getDoc, getFirestore } from 'firebase/firestore';

// استيراد أنواع البيانات من الملف
import { AuthContextType, UserProfile, Session } from './types/auth'; // تم تحديث الاستيراد

// تعريف السياق
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// تعريف الموفر
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // تعريف وظائف Auth
  const auth = getAuth();
  const db = getFirestore();

  useEffect(() => {
    // تسجيل الدخول الأولي باستخدام الرمز المميز المخصص أو كضيف
    const initializeAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined') {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (error) {
        console.error("خطأ في تسجيل الدخول:", error);
      }
    };

    initializeAuth();

    // الاستماع لحالة المصادقة
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        // إذا كان هناك مستخدم، قم بتحميل ملفه الشخصي
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setProfile(userDoc.data() as UserProfile);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth, db]);

  const value = { user, profile, loading, session }; // تم إضافة session إلى القيمة
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook مخصص للاستخدام السهل للسياق
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    console.log("يجب استخدام useAuth داخل AuthProvider");
  }
  return context;
};
