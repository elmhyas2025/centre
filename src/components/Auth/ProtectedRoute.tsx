// src/contexts/AuthContext.tsx
import React, { useState, useEffect, useContext, createContext } from "react";
import { supabase } from "src/lib/supabase";
import { Session, User } from "@supabase/supabase-js";

// هنا تعريف الأنواع (types) كما تحدثنا من قبل
export type Profile = {
    id: string;
    username: string;
    avatar_url?: string;
    // ... أي حقول أخرى في جدول profiles
};

export type AuthContextType = {
    session: Session | null;
    user: User | null;
    profile: Profile | null;
    loading: boolean;
    logout: () => Promise<void>;
};

// إنشاء الـ Context
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Custom hook لاستخدامه
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};

// ... هذا الجزء من ملف آخر، يجب أن يكون AuthProvider في ملف مستقل
// src/components/AuthProvider.tsx

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchUserProfile = async (userId: string) => {
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();

        if (data && !error) {
            setProfile(data as Profile);
        } else {
            setProfile(null);
        }
    };

    useEffect(() => {
        const handleAuthChange = async (event: string, newSession: Session | null) => {
            setSession(newSession);
            setUser(newSession?.user || null);

            if (newSession?.user) {
                await fetchUserProfile(newSession.user.id);
            } else {
                setProfile(null);
            }
            setLoading(false);
        };

        // Check initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            handleAuthChange("INITIAL_SESSION", session);
        });

        // Listen for auth state changes
        const { data: authListener } = supabase.auth.onAuthStateChange(handleAuthChange);

        return () => {
            authListener?.subscription.unsubscribe();
        };
    }, []);

    const logout = async () => {
        await supabase.auth.signOut();
        setProfile(null);
        setSession(null);
        setUser(null);
    };

    const value: AuthContextType = {
        session,
        user,
        profile,
        loading,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};