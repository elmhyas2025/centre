import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, GraduationCap, CreditCard, LogIn, LogOut, Heart, MessageCircle, Share2 } from 'lucide-react';
import { createRoot } from 'react-dom/client';

// Simple mock for a button component using Tailwind CSS classes
const Button = ({ children, className, onClick, variant = 'default', size = 'sm' }) => {
  let baseClasses = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

  if (size === 'sm') {
    baseClasses += ' h-9 px-3';
  } else if (size === 'icon') {
    baseClasses += ' h-9 w-9';
  } else if (size === 'lg') {
    baseClasses += ' h-11 px-8';
  } else {
    baseClasses += ' h-10 px-4 py-2';
  }

  const variantClasses = {
    default: 'bg-primary text-primary-foreground hover:bg-primary/90',
    destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
    outline: 'border border-input hover:bg-accent hover:text-accent-foreground',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    ghost: 'hover:bg-accent hover:text-accent-foreground',
    link: 'underline-offset-4 hover:underline text-primary',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};

// Mock Auth Context for demonstration
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }) => {
  // Initially, the user is logged out (profile is null)
  const [profile, setProfile] = useState(null);

  const login = () => {
    // Mock login action
    setProfile({
      fullName: 'عاطف قطامش',
      email: 'atef.qatamish@example.com',
      role: 'admin'
    });
  };

  const logout = () => {
    // Mock logout action
    setProfile(null);
    alert('تم تسجيل الخروج بنجاح!');
  };

  const value = { profile, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Placeholder pages for the routes
const AccountsPage = () => (
  <div className="p-8 text-center text-2xl font-bold font-cairo text-gray-700">
    صفحة الحسابات
  </div>
);

// New HomePage with a social media-like feed
const HomePage = () => {
  // Mock data for posts
  const posts = [
    {
      id: 1,
      author: 'إدارة الأكاديمية',
      authorImage: 'https://placehold.co/50x50/3b82f6/ffffff?text=E',
      timestamp: 'منذ ساعتين',
      content: 'نحن فخورون بطلابنا الذين شاركوا في مسابقة العلوم الوطنية وحققوا مراكز متقدمة! تهانينا لجميع المشاركين!',
      image: 'https://placehold.co/600x400/1e40af/ffffff?text=Science+Competition'
    },
    {
      id: 2,
      author: 'المعلمة سارة',
      authorImage: 'https://placehold.co/50x50/ef4444/ffffff?text=S',
      timestamp: 'منذ يوم',
      content: 'درس شيق اليوم عن تاريخ الحضارة الإسلامية. كان التفاعل مع الطلاب رائعًا! #تاريخ #تعليم',
      image: 'https://placehold.co/600x400/991b1b/ffffff?text=History+Class'
    },
    {
      id: 3,
      author: 'ولي أمر',
      authorImage: 'https://placehold.co/50x50/10b981/ffffff?text=P',
      timestamp: 'منذ يومين',
      content: 'أود أن أشكر إدارة الأكاديمية على تنظيم الرحلة الميدانية الأخيرة. ابني استمتع بها كثيرًا وتعلم الكثير.',
      image: null // A post without an image
    },
    {
      id: 4,
      author: 'فريق الأنشطة',
      authorImage: 'https://placehold.co/50x50/f59e0b/ffffff?text=A',
      timestamp: 'منذ 3 أيام',
      content: 'لا تفوتوا فعاليات اليوم الرياضي المفتوح يوم الخميس! كونوا على الموعد للمزيد من المرح والنشاط.',
      image: 'https://placehold.co/600x400/d97706/ffffff?text=Sports+Day'
    },
    {
      id: 5,
      author: 'الأستاذ خالد',
      authorImage: 'https://placehold.co/50x50/4ade80/ffffff?text=K',
      timestamp: 'منذ 4 أيام',
      content: 'نتائج الاختبارات الشهرية لمادة الرياضيات متاحة الآن على بوابة الطلاب.',
      image: null
    },
    {
      id: 6,
      author: 'إدارة الأكاديمية',
      authorImage: 'https://placehold.co/50x50/3b82f6/ffffff?text=E',
      timestamp: 'منذ أسبوع',
      content: 'تذكير بموعد سداد الرسوم الدراسية للفصل الدراسي الحالي. يمكنكم الدفع عبر صفحة الحسابات.',
      image: 'https://placehold.co/600x400/2563eb/ffffff?text=Tuition+Fees+Reminder'
    },
  ];

  return (
    <div className="p-4 sm:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-xl mx-auto space-y-6" style={{ direction: 'rtl' }}>
        {posts.map(post => (
          <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <img className="h-10 w-10 rounded-full" src={post.authorImage} alt={`${post.author} avatar`} />
                <div className="flex-grow">
                  <p className="text-sm font-medium text-gray-900">{post.author}</p>
                  <p className="text-xs text-gray-500">{post.timestamp}</p>
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-gray-800 leading-relaxed mb-4">{post.content}</p>
              {post.image && (
                <img
                  className="rounded-lg w-full object-cover"
                  src={post.image}
                  alt="Post content"
                />
              )}
            </div>
            <div className="border-t border-gray-200 p-2 flex justify-around items-center text-gray-500">
              <Button variant="ghost" className="flex items-center gap-2" onClick={() => {}}>
                <Heart className="h-4 w-4" />
                <span>إعجاب</span>
              </Button>
              <Button variant="ghost" className="flex items-center gap-2" onClick={() => {}}>
                <MessageCircle className="h-4 w-4" />
                <span>تعليق</span>
              </Button>
              <Button variant="ghost" className="flex items-center gap-2" onClick={() => {}}>
                <Share2 className="h-4 w-4" />
                <span>مشاركة</span>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// The updated Navigation component
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { profile, logout } = useAuth(); // تم حذف login لأننا سنستخدم Link

  const navigationItems = [
    { name: 'الرئيسية', icon: GraduationCap, href: '/' },
    { name: 'الحسابات', icon: CreditCard, href: '/accounts' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500 rounded-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-gray-900">إمتياز أكاديمي</h1>
              <p className="text-sm text-gray-500">تعليــم جــودة تفــوق</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1" style={{ direction: 'rtl' }}>
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link key={item.name} to={item.href}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg'
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                    onClick={() => {}}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Button>
                </Link>
              );
            })}
          </div>

          {/* User Profile / Login Button & Mobile Menu */}
          <div className="flex items-center gap-3">
            {profile ? (
              /* User Profile Section */
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">
                    {profile?.fullName || profile?.email}
                  </p>
                  <p className="text-xs text-gray-500">
                    {profile?.role === 'admin' && 'مدير النظام'}
                  </p>
                </div>
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hidden sm:flex">
                  <span className="text-white font-bold text-sm">
                    {profile?.fullName?.charAt(0) || profile?.email?.charAt(0) || 'ن'}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="hidden sm:flex text-gray-500 hover:text-gray-900 hover:bg-gray-100 p-2"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              /* Login Button */
              <Link to="/login">
                <Button
                  variant="default"
                  size="sm"
                  className="hidden sm:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white shadow-md transition-all duration-300 hover:scale-105"
                  onClick={() => {}}
                >
                  <LogIn className="h-4 w-4" />
                  <span>تسجيل الدخول</span>
                </Button>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-slide-up" style={{ direction: 'rtl' }}>
            <div className="flex flex-col gap-2">
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link key={item.name} to={item.href} onClick={() => setIsMenuOpen(false)}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className={`flex items-center gap-3 px-4 py-3 text-right justify-start w-full transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white'
                          : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="font-medium">{item.name}</span>
                    </Button>
                  </Link>
                );
              })}
              {/* Mobile Login/Logout Button */}
              {profile ? (
                <Button
                  variant="ghost"
                  className="flex items-center gap-3 px-4 py-3 text-right justify-start w-full transition-all duration-300 text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                  onClick={() => { logout(); setIsMenuOpen(false); }}
                >
                  <LogOut className="h-5 w-5" />
                  <span className="font-medium">تسجيل الخروج</span>
                </Button>
              ) : (
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant="default"
                    className="flex items-center gap-3 px-4 py-3 text-right justify-start w-full transition-all duration-300 bg-green-500 hover:bg-green-600 text-white"
                    onClick={() => {}}
                  >
                    <LogIn className="h-5 w-5" />
                    <span className="font-medium">تسجيل الدخول</span>
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const App = () => {
  // We need to define some simple styles to make it look decent
  // The original code uses classes like `bg-card`, `border-border`, etc. which are not defined here.
  // I will replace them with some basic Tailwind classes for a clean look.
  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap');
        body {
          font-family: 'Cairo', sans-serif;
        }
        .animate-slide-up {
          animation: slideUp 0.3s ease-out;
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        `}
      </style>
      <BrowserRouter>
        <AuthProvider>
          <Navigation />
          <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/accounts" element={<AccountsPage />} />
              <Route path="/login" element={<div>هذه صفحة تسجيل الدخول</div>} />
              <Route path="*" element={<div className="p-8 text-center text-gray-500">404 - الصفحة غير موجودة</div>} />
            </Routes>
          </main>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
};

// Export the main App component for rendering
export default App;
