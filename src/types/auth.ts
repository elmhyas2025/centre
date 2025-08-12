// src/types/auth.ts

// نستخدم هذه الواجهات من مكتبة supabase
import { Session, User } from '@supabase/supabase-js';

// تعريف نوع الأدوار الممكنة للمستخدم
// يجب تصدير هذا النوع
export type UserRole = 'student' | 'teacher' | 'admin' | 'accountant' | 'parent' | 'supervisor';

// تعريف هيكل بيانات ملف المستخدم الشخصي (ProfileType)
// يجب تصدير هذه الواجهة
export interface ProfileType {
    id: string; // معرف المستخدم
    username: string;
    fullName: string;
    email: string;
    role: UserRole;
    avatar_url: string;
    // يمكن إضافة خصائص أخرى من جدول 'profiles' هنا
}

// تعريف هيكل سياق المصادقة (AuthContextType)
// يجب تصدير هذه الواجهة
export interface AuthContextType {
    session: Session | null;
    user: User | null;
    profile: ProfileType | null;
    loading: boolean;
    logout: () => Promise<void>;
}
