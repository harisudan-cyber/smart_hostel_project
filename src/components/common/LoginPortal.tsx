import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { KaheLogo } from './KaheLogo';
import {
  Shield,
  UserCheck,
  GraduationCap,
  HeartHandshake,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  AlertCircle,
  LogIn
} from 'lucide-react';

interface LoginPortalProps {
  onLoginSuccess?: () => void;
}

export const LoginPortal: React.FC<LoginPortalProps> = ({ onLoginSuccess }) => {
  const { login } = useAuth();
  const [step, setStep] = useState<'select' | 'login'>('select');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [identifier, setIdentifier] = useState('alex.rivera@student.edu');
  const [password, setPassword] = useState('student123');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const modules: {
    role: UserRole;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    color: string;
    borderColor: string;
    accentColor: string;
    demoEmail: string;
    demoPhone: string;
    demoPass: string;
    desc: string;
  }[] = [
    {
      role: 'student',
      title: 'Student Module',
      subtitle: 'Resident Desk & Digital Pass',
      icon: <GraduationCap className="w-7 h-7" />,
      color: 'bg-emerald-500/10 text-emerald-400',
      borderColor: 'border-emerald-500/40 hover:border-emerald-500',
      accentColor: '#10B981',
      demoEmail: 'alex.rivera@student.edu',
      demoPhone: '+1 (555) 012-3456',
      demoPass: 'student123',
      desc: 'View personal attendance, apply for home passes, submit complaints & rate daily mess meals.'
    },
    {
      role: 'warden',
      title: 'Warden Module',
      subtitle: 'Block Supervision & Gate Pass',
      icon: <UserCheck className="w-7 h-7" />,
      color: 'bg-blue-500/10 text-blue-400',
      borderColor: 'border-blue-500/40 hover:border-blue-500',
      accentColor: '#3B82F6',
      demoEmail: 'warden.alpha@hostel.edu',
      demoPhone: '+1 (555) 014-9988',
      demoPass: 'warden123',
      desc: 'Scan QR attendance, review & sign leave passes, handle block maintenance & complaints.'
    },
    {
      role: 'parent',
      title: 'Parent Module',
      subtitle: 'Guardianship & Consent Desk',
      icon: <HeartHandshake className="w-7 h-7" />,
      color: 'bg-amber-500/10 text-amber-400',
      borderColor: 'border-amber-500/40 hover:border-amber-500',
      accentColor: '#F59E0B',
      demoEmail: 'robert.rivera@gmail.com',
      demoPhone: '+1 (555) 011-9876',
      demoPass: 'parent123',
      desc: 'Monitor child gate logs, review leave pass applications & approve digital parental consents.'
    },
    {
      role: 'admin',
      title: 'Admin Module',
      subtitle: 'System Control & Enrollments',
      icon: <Shield className="w-7 h-7" />,
      color: 'bg-[#C5A059]/10 text-[#C5A059]',
      borderColor: 'border-[#C5A059]/40 hover:border-[#C5A059]',
      accentColor: '#C5A059',
      demoEmail: 'admin@hostel.edu',
      demoPhone: '+1 (555) 019-2834',
      demoPass: 'admin123',
      desc: 'Exclusive access to register Students, Parents, Wardens, manage rooms & system configuration.'
    }
  ];

  const currentModule = modules.find(m => m.role === selectedRole) || modules[0];

  const handleSelectModule = (role: UserRole) => {
    setSelectedRole(role);
    setErrorMsg('');
    const target = modules.find(m => m.role === role);
    if (target) {
      setIdentifier(target.demoEmail);
      setPassword(target.demoPass);
    }
    setStep('login');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setErrorMsg('Please enter your registered Email Address or Phone Number.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const success = await login(identifier.trim(), password);
      if (success) {
        if (onLoginSuccess) onLoginSuccess();
      } else {
        setErrorMsg(`Invalid credentials or no ${currentModule.title} account matched with this Email / Phone.`);
      }
    } catch (err) {
      setErrorMsg('Login failed. Please verify your credentials and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemoFill = (usePhone = false) => {
    setIdentifier(usePhone ? currentModule.demoPhone : currentModule.demoEmail);
    setPassword(currentModule.demoPass);
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen dark:bg-[#0F1115] bg-slate-100 dark:text-[#E0E0E0] text-slate-900 flex flex-col justify-center items-center py-10 px-4 sm:px-6 lg:px-8 font-sans relative overflow-y-auto">
      {/* Subtle Background Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl w-full z-10 space-y-8 my-auto">
        {step === 'select' ? (
          /* STEP 1: MODULE SELECTION PAGE */
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Header */}
            <div className="text-center space-y-4">
              <div className="flex justify-center mb-2">
                <KaheLogo size="xl" showSubtitle={true} />
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full dark:bg-[#1F232A] bg-white dark:border-[#2A2D35] border-slate-300 text-xs font-semibold text-[#006A38] dark:text-[#008748] shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                Karpagam Academy of Higher Education
              </div>
              <h1 className="text-3xl sm:text-5xl font-serif italic dark:text-white text-slate-900 tracking-tight">
                Smart Hostel
              </h1>
              <p className="text-base sm:text-xl font-serif italic text-[#C5A059] font-medium -mt-2">
                KAHE University
              </p>
              <p className="text-xs sm:text-sm dark:text-[#8E9299] text-slate-600 max-w-xl mx-auto font-light">
                Select your assigned portal module below to log in to the KAHE University Smart Hostel System.
              </p>
            </div>

            {/* 4 Module Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {modules.map(mod => (
                <div
                  key={mod.role}
                  onClick={() => handleSelectModule(mod.role)}
                  className={`p-6 rounded-3xl dark:bg-[#16191E] bg-white border ${mod.borderColor} cursor-pointer transition-all duration-200 flex flex-col justify-between group hover:scale-[1.03] hover:shadow-2xl dark:hover:bg-[#1A1E26] hover:bg-slate-50 relative overflow-hidden shadow-md`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-14 h-14 rounded-2xl ${mod.color} flex items-center justify-center font-bold shadow-md`}>
                        {mod.icon}
                      </div>
                      <span className="text-[10px] uppercase tracking-wider font-mono px-2.5 py-1 rounded-full dark:bg-[#1F232A] bg-slate-100 dark:text-[#8E9299] text-slate-600 group-hover:text-[#C5A059] transition-colors">
                        Module
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-xl dark:text-white text-slate-900 font-semibold group-hover:text-[#C5A059] transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-xs dark:text-[#8E9299] text-slate-500 font-mono mt-1">{mod.subtitle}</p>
                    </div>

                    <p className="text-xs dark:text-[#8E9299]/90 text-slate-600 leading-relaxed pt-1">
                      {mod.desc}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t dark:border-[#2A2D35] border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#C5A059] group-hover:underline flex items-center gap-1">
                      <LogIn className="w-3.5 h-3.5" /> Login Page
                    </span>
                    <ArrowRight className="w-4 h-4 dark:text-[#8E9299] text-slate-400 dark:group-hover:text-white group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center text-xs dark:text-[#8E9299] text-slate-500 font-mono pt-4">
              <span>Order: <strong>Student</strong> • <strong>Warden</strong> • <strong>Parent</strong> • <strong>Admin</strong></span>
            </div>
          </div>
        ) : (
          /* STEP 2: DEDICATED MODULE LOGIN PAGE */
          <div className="max-w-xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-300">
            {/* Top Back Navigation Button */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setStep('select');
                  setErrorMsg('');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-300 text-xs dark:text-[#8E9299] text-slate-700 dark:hover:text-white hover:text-slate-900 hover:border-[#C5A059] transition-all font-mono shadow-sm"
              >
                <ArrowLeft className="w-4 h-4 text-[#C5A059]" /> Back to Module Selection
              </button>

              <span className={`px-3.5 py-1 rounded-full text-xs font-mono font-semibold capitalize border ${currentModule.color} ${currentModule.borderColor}`}>
                {currentModule.role} Portal Mode
              </span>
            </div>

            {/* Dedicated Login Card */}
            <div className="dark:bg-[#16191E] bg-white rounded-3xl border dark:border-[#2A2D35] border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-4 border-b dark:border-[#2A2D35] border-slate-200 pb-5">
                <div className={`p-3.5 rounded-2xl ${currentModule.color} shadow-lg shrink-0`}>
                  {currentModule.icon}
                </div>
                <div>
                  <h2 className="font-serif text-2xl dark:text-white text-slate-900 font-medium">
                    {currentModule.title} Sign In
                  </h2>
                  <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-0.5">
                    Log in via registered Email Address or Phone Number
                  </p>
                </div>
              </div>

              {errorMsg && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold dark:text-[#8E9299] text-slate-600 uppercase tracking-wider mb-2">
                    Email Address or Phone Number *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8E9299]">
                      {identifier.includes('@') ? <Mail className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                    </div>
                    <input
                      type="text"
                      required
                      value={identifier}
                      onChange={e => setIdentifier(e.target.value)}
                      placeholder={`e.g. ${currentModule.demoEmail} or ${currentModule.demoPhone}`}
                      className="w-full pl-10 pr-4 py-3 dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-300 rounded-xl dark:text-white text-slate-900 text-sm placeholder-[#8E9299]/50 focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold dark:text-[#8E9299] text-slate-600 uppercase tracking-wider mb-2">
                    Password *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8E9299]">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Enter account password"
                      className="w-full pl-10 pr-4 py-3 dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-300 rounded-xl dark:text-white text-slate-900 text-sm placeholder-[#8E9299]/50 focus:outline-none focus:border-[#C5A059] transition-colors"
                    />
                  </div>
                </div>

                {/* Quick Helper Credentials Display & Demo Selectors */}
                <div className="p-4 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 text-xs space-y-2 font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] dark:text-[#8E9299] text-slate-500 uppercase font-bold tracking-widest">
                      Active Demo Credentials ({currentModule.title}):
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleQuickDemoFill(false)}
                        className="text-[11px] text-[#C5A059] hover:underline font-semibold"
                      >
                        Use Email
                      </button>
                      <span className="text-[#8E9299]">•</span>
                      <button
                        type="button"
                        onClick={() => handleQuickDemoFill(true)}
                        className="text-[11px] dark:text-[#8E9299] text-slate-600 dark:hover:text-white hover:text-slate-900 hover:underline"
                      >
                        Use Phone
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 dark:text-[#E0E0E0] text-slate-800 pt-1 border-t dark:border-[#2A2D35]/60 border-slate-200">
                    <span>Email: <strong className="text-[#C5A059]">{currentModule.demoEmail}</strong></span>
                    <span className="text-[#8E9299]">•</span>
                    <span>Phone: <strong className="text-[#C5A059]">{currentModule.demoPhone}</strong></span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-[#0F1115] font-bold text-sm tracking-wide uppercase transition-all shadow-lg shadow-[#C5A059]/20 flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Authenticating...</span>
                  ) : (
                    <>
                      <span>Sign In To {currentModule.title}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              {/* Admin Rights Notice */}
              <div className="pt-2 text-center text-[11px] dark:text-[#8E9299] text-slate-500">
                <span>Note: Only <strong className="dark:text-white text-slate-900 font-semibold">Admin users</strong> have permissions to register new Students, Parents, and Wardens.</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

