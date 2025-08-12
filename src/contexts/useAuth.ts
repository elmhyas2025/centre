// src/contexts/useAuth.ts

import { useContext } from 'react';
import { AuthContext, AuthContextType } from './AuthContext'; // تم تصحيح المسار إلى AuthContext

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    
    // هذا الشرط يتحقق مما إذا كان السياق غير معرف
    if (context === undefined) {
        // إذا لم يكن السياق معرفاً، يتم إلقاء خطأ
        throw new Error("useAuth must be used within an AuthProvider");
    }
    
    // إذا كان السياق معرفاً، يتم إرجاع قيمة السياق
    return context;
};