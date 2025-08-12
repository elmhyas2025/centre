import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './contexts/useAuth';

// استيراد جميع المكونات
import LoginPortal from './components/Auth/LoginPortal';
import StudentSignup from './components/Auth/StudentSignup';
import TeacherSignup from './components/Auth/TeacherSignup';
import Navigation from './components/Navigation';

// استيراد لوحات التحكم
import StudentDashboard from './dashboards/StudentDashboard';
import TeacherDashboard from './dashboards/TeacherDashboard';
import AdminDashboard from './dashboards/AdminDashboard';
import AccountantDashboard from './dashboards/AccountantDashboard';
import ParentDashboard from './dashboards/ParentDashboard';
import SupervisorDashboard from './dashboards/SupervisorDashboard';

/**
 * هذا المكون يحمي المسارات.
 * يعرض المكون الفرعي إذا كان المستخدم مسجلاً ولديه الدور الصحيح.
 * وإلا، فإنه يعيد توجيه المستخدم إلى صفحة تسجيل الدخول أو لوحة التحكم المناسبة.
 */
const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, profile, loading } = useAuth();

  // عرض حالة التحميل
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-lg text-gray-700">جاري التحميل...</p>
      </div>
    );
  }

  // إعادة التوجيه إلى صفحة تسجيل الدخول إذا لم يكن المستخدم مسجلاً
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // إعادة التوجيه إلى لوحة التحكم الصحيحة إذا كان الدور غير مطابق
  if (requiredRole && profile?.role !== requiredRole) {
    // يمكنك تعديل هذا السطر لإعادة التوجيه إلى صفحة خطأ أو الصفحة الرئيسية
    return <Navigate to={`/${profile?.role}-dashboard`} replace />;
  }

  // عرض المكون الفرعي إذا كان كل شيء على ما يرام
  return children;
};

/**
 * هذا المكون المساعد يتعامل مع منطق المسار الجذر.
 * يعيد توجيه المستخدم إلى لوحة التحكم الخاصة به إذا كان مسجلاً.
 * وإلا، يعيد توجيهه إلى صفحة تسجيل الدخول.
 */
const RedirectBasedOnAuth = () => {
  const { user, profile, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-lg text-gray-700">جاري التحميل...</p>
      </div>
    );
  }
  
  // إذا كان المستخدم مسجلاً، قم بإعادة توجيهه إلى لوحة التحكم الخاصة به
  if (user && profile) {
    return <Navigate to={`/${profile.role}-dashboard`} replace />;
  }
  
  // إذا لم يكن مسجلاً، قم بإعادة توجيهه إلى صفحة تسجيل الدخول
  return <Navigate to="/login" replace />;
};

/**
 * هذا هو المكون الرئيسي للتطبيق (App).
 * يغلف كل المسارات بـ AuthProvider.
 */
const App = () => {
  return (
    <AuthProvider>
      <div className="bg-gray-50 min-h-screen">
        <Navigation />
        <div className="container mx-auto p-4">
          <Routes>
            {/* المسارات العامة (متاحة للجميع) */}
            <Route path="/login" element={<LoginPortal />} />
            <Route path="/student-signup" element={<StudentSignup />} />
            <Route path="/teacher-signup" element={<TeacherSignup />} />

            {/* المسارات المحمية لكل لوحة تحكم بناءً على الدور */}
            <Route
              path="/student-dashboard"
              element={
                <ProtectedRoute requiredRole="student">
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher-dashboard"
              element={
                <ProtectedRoute requiredRole="teacher">
                  <TeacherDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin-dashboard"
              element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/accountant-dashboard"
              element={
                <ProtectedRoute requiredRole="accountant">
                  <AccountantDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/parent-dashboard"
              element={
                <ProtectedRoute requiredRole="parent">
                  <ParentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/supervisor-dashboard"
              element={
                <ProtectedRoute requiredRole="supervisor">
                  <SupervisorDashboard />
                </ProtectedRoute>
              }
            />

            {/* إعادة توجيه المسار الرئيسي */}
            <Route
              path="/"
              element={
                <RedirectBasedOnAuth />
              }
            />

            {/* التعامل مع 404 - الصفحة غير موجودة */}
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center h-[calc(100vh-8rem)]">
                <h1 className="text-4xl font-bold text-gray-800">404</h1>
                <p className="mt-2 text-lg text-gray-600">الصفحة غير موجودة</p>
              </div>
            } />
          </Routes>
        </div>
      </div>
    </AuthProvider>
  );
};

export default App;
