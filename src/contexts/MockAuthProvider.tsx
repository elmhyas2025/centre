// src/contexts/MockAuthProvider.tsx

// هنستخدم createContext و useContext من React
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// هنعرف الأنواع (Types) عشان TypeScript يتعرف على شكل البيانات
// ممكن تضيف الأنواع دي في ملف منفصل لو تحب، لكن حاليًا هنعرفها هنا للتبسيط
type User = {
  username: string;
  role: string;
};

type Student = {
  id: string;
  name: string;
  // أضف أي خصائص أخرى للطالب هنا
};

type Record = {
  date: string;
  status: string;
  notes: string;
};

// هنا الكائن اللي بيحتوي على الدوال اللي بتحاكي الـ Backend
// هنستخدم export عشان نقدر نستورده في أي مكان
export const supabase = {
  // دالة لجلب بيانات المستخدم
  getUser: async (username: string): Promise<User> => {
    // هنا بتحاكي طلب HTTP. في التطبيق الحقيقي هتستخدم fetch أو axios
    return {
      username: username,
      role: 'parent', // أو 'teacher' أو 'student'
    };
  },

  // دالة لجلب بيانات الطالب
  getStudent: async (studentId: string): Promise<Student> => {
    // بيانات تجريبية للطالب
    return {
      id: studentId,
      name: `Student ${studentId}`,
    };
  },

  // دالة لجلب سجلات الحضور والملاحظات
  getAttendanceAndNotes: async (parentId: string, studentId: string): Promise<Record[]> => {
    // بيانات تجريبية للسجلات
    return [
      { date: '2025-08-10', status: 'present', notes: 'Excellent participation' },
      { date: '2025-08-09', status: 'absent', notes: 'Informed absence' },
      { date: '2025-08-08', status: 'present', notes: 'On time' },
    ];
  },
};