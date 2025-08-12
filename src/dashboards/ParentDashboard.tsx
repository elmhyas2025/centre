// src/dashboards/ParentDashboard.tsx

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Users } from "lucide-react";
import { supabase } from "@/lib/supabaseClient"; // تأكد من المسار الصحيح
import { AttendanceNote } from "@/lib/types"; // تأكد من المسار الصحيح

// دالة مخصصة لجلب المستخدم حسب اسم المستخدم من جدول المستخدمين في Supabase
async function getUserByUsername(username: string) {
    const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("username", username)
        .single();
    if (error) {
        console.error("Error fetching user:", error);
        return null;
    }
    return data;
}

// تعريف الأنواع (Types)
// يفضل أن تكون هذه الأنواع في ملفات منفصلة مثل "@/lib/types" لسهولة الإدارة
interface ParentType {
    studentId?: string;
    [key: string]: unknown;
}

interface StudentType {
    fullName: string;
    grade: string;
    subject: string;
    groupType: string;
    [key: string]: unknown;
}

// تعديل نوع بيانات السجل ليشمل اسم المعلم
interface RecordWithTeacher extends AttendanceNote {
    status: string; // Ensure status is present
    teacherFullName?: string;
}

// Define the component and accept username as a prop
interface ParentDashboardProps {
    username: string;
    onLogout: () => void;
}

const ParentDashboard: React.FC<ParentDashboardProps> = ({ username, onLogout }) => {
    const [parentData, setParentData] = useState<ParentType | null>(null);
    const [studentData, setStudentData] = useState<StudentType | null>(null);
    const [attendanceRecords, setAttendanceRecords] = useState<RecordWithTeacher[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const parent = await getUserByUsername(username);
                setParentData(parent);
                if (parent && parent.studentId) {
                    // 2. جلب بيانات الطالب باستخدام await
                    const { data: student, error: studentError } = await supabase
                        .from("students")
                        .select("*")
                        .eq("id", parent.studentId)
                        .single();
                    if (studentError) {
                        console.error("Error fetching student:", studentError);
                        setStudentData(null);
                        return;
                    }
                    setStudentData(student);

                    // 3. جلب سجلات الحضور باستخدام await
                    const { data: records, error: attendanceError } = await supabase
                        .from("attendance_notes")
                        .select("*")
                        .eq("studentId", parent.studentId);

                    if (attendanceError) {
                        console.error("Error fetching attendance records:", attendanceError);
                        setAttendanceRecords([]);
                        return;
                    }

                    // 4. جلب أسماء المعلمين لكل سجل وتضمينها
                    const recordsWithTeachers = await Promise.all(
                        (records || []).map(async (record) => {
                            const teacher = await getUserByUsername(record.teacherUsername);
                            return { ...record, teacherFullName: teacher?.fullName || record.teacherUsername };
                        })
                    );
                    setAttendanceRecords(recordsWithTeachers);
                }
            } catch (error) {
                console.error("Failed to fetch data:", error);
            }
        };
        fetchData();
    }, [username]);

    if (!studentData) {
        return (
            <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
                <div className="flex justify-between w-full max-w-6xl mb-6">
                    <h1 className="text-3xl font-bold text-green-600 font-cairo">لوحة تحكم ولي الأمر</h1>
                    <Button onClick={onLogout} variant="destructive">تسجيل الخروج</Button>
                </div>
                <Card className="w-full max-w-6xl text-center p-8">
                    <Users className="h-16 w-16 mx-auto text-green-400 mb-4" />
                    <p className="text-lg">لا يوجد طالب مرتبط بهذا الحساب.</p>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
            <div className="flex justify-between w-full max-w-6xl mb-6">
                <h1 className="text-3xl font-bold text-green-600 font-cairo">لوحة تحكم ولي الأمر</h1>
                <Button onClick={onLogout} variant="destructive">تسجيل الخروج</Button>
            </div>
            <Card className="w-full max-w-6xl">
                <CardHeader>
                    <CardTitle>بيانات الطالب: {studentData.fullName}</CardTitle>
                    <CardDescription>متابعة أداء ابنك وسجل حضوره.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                                            {record.status === "present" ? <span className="text-green-600">حاضر</span> : <span className="text-red-600">غائب</span>}
                                        </TableCell>
                                        <TableCell>{record.note || "-"}</TableCell>
                                        <TableCell>{record.teacherFullName}</TableCell>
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

export default ParentDashboard;