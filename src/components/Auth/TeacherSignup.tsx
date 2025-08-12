// src/components/Auth/TeacherSignup.tsx

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link } from "react-router-dom"; // تم استيراد Link

// استيراد المكونات
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

// استيراد الأيقونات
import { Loader2, UserPlus } from "lucide-react";

// استيراد الواجهة الخلفية الوهمية والأنواع
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";


const teacherSignupSchema = z.object({
    fullName: z.string().min(2, "الاسم الكامل مطلوب"),
    username: z.string().min(4, "اسم المستخدم يجب أن يكون 4 أحرف على الأقل"),
    password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
    phoneNumber: z.string().regex(/^01[0-2,5]\d{8}$/, "رقم الهاتف غير صحيح"),
    specialty: z.string().min(1, "يرجى تحديد التخصص")
});
type TeacherSignupForm = z.infer<typeof teacherSignupSchema>;

// تم حذف الواجهة (interface) والـ props القديمة
// interface TeacherSignupProps {
//     onBackToLogin: () => void;
// }

const TeacherSignup = () => { // تم حذف الـ props من هنا
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const form = useForm<TeacherSignupForm>({
        resolver: zodResolver(teacherSignupSchema),
    });

    const onSubmit = async (data: TeacherSignupForm) => {
        setIsLoading(true);
        try {
            // Sign up the user with Supabase Auth
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: data.username, // assuming username is an email, otherwise use a real email field
                password: data.password,
                options: {
                    data: {
                        fullName: data.fullName,
                        phoneNumber: data.phoneNumber,
                        specialty: data.specialty,
                        role: "teacher"
                    }
                }
            });

            if (authError) {
                throw new Error(authError.message);
            }

            // Optionally, insert teacher profile into a teachers table
            const { error: insertError } = await supabase
                .from("teachers")
                .insert([{
                    user_id: authData?.user?.id,
                    full_name: data.fullName,
                    username: data.username,
                    phone_number: data.phoneNumber,
                    specialty: data.specialty,
                    status: "pending"
                }]);

            if (insertError) {
                throw new Error(insertError.message);
            }

            toast({
                title: "تم إرسال طلب التسجيل",
                description: "سيتم مراجعة طلبك من قبل الإدارة والموافقة عليه قريباً."
            });
            // هنا يمكنك إضافة منطق للتوجيه بعد التسجيل إذا رغبت
        } catch (error: unknown) {
            let message = "حدث خطأ غير متوقع";
            if (error instanceof Error) {
                message = error.message;
            }
            toast({
                title: "خطأ في التسجيل",
                description: message,
                variant: "destructive"
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg">
                <CardHeader className="text-center">
                    <UserPlus className="h-12 w-12 mx-auto mb-2 text-purple-600" />
                    <CardTitle className="font-cairo">تسجيل معلم جديد</CardTitle>
                    <CardDescription>املأ البيانات التالية لإرسال طلب التسجيل.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField control={form.control} name="fullName" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>الاسم الكامل</FormLabel>
                                    <FormControl><Input placeholder="الاسم الكامل" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="username" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>اسم المستخدم</FormLabel>
                                    <FormControl><Input placeholder="اسم المستخدم" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="password" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>كلمة المرور</FormLabel>
                                    <FormControl><Input type="password" placeholder="••••••" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>رقم الهاتف</FormLabel>
                                    <FormControl><Input placeholder="01xxxxxxxxx" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="specialty" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>التخصص</FormLabel>
                                    <FormControl><Input placeholder="مثل: اللغة الفرنسية" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <div className="flex gap-2">
                                {/* تم استبدال Button بـ Link لتوجيه المستخدم إلى صفحة تسجيل الدخول */}
                                <Link to="/login" className="flex-1">
                                    <Button type="button" variant="outline" className="w-full">رجوع</Button>
                                </Link>
                                <Button type="submit" disabled={isLoading} className="flex-1">
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    إرسال الطلب
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
};

export default TeacherSignup;
