// src/dashboards/StudentDashboard.tsx

import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/useAuth"; // استيراد hook للوصول إلى بيانات المستخدم

// استيراد المكونات
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";

// استيراد الواجهة الخلفية الحقيقية (supabase) والأنواع
import { supabase } from "../lib/supabaseClient";
import { AttendanceNote } from "@/lib/types";

// تعريف نوع بيانات الطالب بناءً على ما تتوقعه من Supabase
interface StudentProfile {
  fullName: string;
  subject: string;
  groupType: string;
  grade?: string;
  username: string; // إضافة username لسهولة البحث
}

const StudentDashboard = () => {
  const { user, profile, logout } = useAuth();
  const [studentData, setStudentData] = useState<StudentProfile | null>(null);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      if (!profile?.username) {
        setLoading(false);
        return;
      }

      try {
        // الخطوة 1: جلب بيانات الطالب من جدول "students"
        const { data: student, error: studentError } = await supabase
          .from("students")
          .select("*")
          .eq("username", profile.username)
          .single();

        if (studentError) {
          throw new Error("Failed to fetch student data: " + studentError.message);
        }
        setStudentData(student);

        // الخطوة 2: جلب سجلات الحضور والملاحظات من جدول "attendance"
        const { data: attendance, error: attendanceError } = await supabase
          .from("attendance")
          .select("*")
          .eq("studentUsername", profile.username)
          .order("date", { ascending: false });

        if (attendanceError) {
          throw new Error("Failed to fetch attendance records: " + attendanceError.message);
        }
        setAttendanceRecords(attendance || []);
      } catch (e: any) {
        setError(e.message);
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [profile?.username]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>جاري تحميل البيانات...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        <p>حدث خطأ: {error}</p>
      </div>
    );
  }

  if (!profile || !studentData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>لا يمكن العثور على بيانات الطالب. يرجى التأكد من تسجيل الدخول بشكل صحيح.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <div className="flex justify-between w-full max-w-6xl mb-6">
        <h1 className="text-3xl font-bold text-blue-600 font-cairo">لوحة تحكم الطالب</h1>
        <Button onClick={logout} variant="destructive">تسجيل الخروج</Button>
      </div>
      <Card className="w-full max-w-6xl">
        <CardHeader>
          <CardTitle>بيانات الطالب</CardTitle>
          <CardDescription>عرض معلوماتك الشخصية وسجل الحضور.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">الاسم الكامل:</p>
              <p className="text-lg font-semibold">{studentData.fullName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">المرحلة الدراسية:</p>
              <p className="text-lg font-semibold">{studentData.grade}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">المادة:</p>
              <p className="text-lg font-semibold">{studentData.subject}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">نوع المجموعة:</p>
              <p className="text-lg font-semibold">{studentData.groupType}</p>
            </div>
          </div>
          <Separator />
          <h2 className="text-2xl font-semibold mt-4">سجل الحضور والملاحظات</h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>التاريخ</TableHead>
                  <TableHead>حالة الحضور</TableHead>
                  <TableHead>الملاحظات</TableHead>
                  <TableHead>المعلم</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {attendanceRecords.length > 0 ? attendanceRecords.map((record, index) => (
                  <TableRow key={index}>
                    <TableCell>{record.date}</TableCell>
                    <TableCell>
                      {record.attendance === "present" ? <span className="text-green-600">حاضر</span> : <span className="text-red-600">غائب</span>}
                    </TableCell>
                    <TableCell>{record.note || "-"}</TableCell>
                    <TableCell>{record.teacherUsername}</TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-gray-500">لا يوجد سجل حضور حتى الآن.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentDashboard;