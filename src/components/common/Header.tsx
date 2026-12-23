import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { ProfilePhotoModal } from './ProfilePhotoModal';
import { KaheLogo } from './KaheLogo';
import {
  Shield,
  UserCheck,
  GraduationCap,
  HeartHandshake,
  Bell,
  Sparkles,
  LogOut,
  Sun,
  Moon,
  Camera,
  CheckCircle2,
  ChevronDown,
  ArrowLeft,
  Home
} from 'lucide-react';

interface HeaderProps {
  onOpenQrScanner: () => void;
  onOpenAiAssistant: () => void;
  onOpenNotifications: () => void;
  unreadCount: number;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
  previousTabName?: string;
  activeTab?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenQrScanner,
  onOpenAiAssistant,
  onOpenNotifications,
  unreadCount,
  darkMode,
  setDarkMode,
  onGoBack,
  canGoBack,
  previousTabName,
  activeTab
}) => {
  const { user, role, switchRole, logout } = useAuth();
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [isProfilePhotoModalOpen, setIsProfilePhotoModalOpen] = useState(false);

  const rolesList: { role: UserRole; label: string; icon: React.ReactNode; color: string }[] = [
    { role: 'admin', label: 'Admin Portal', icon: <Shield className="w-4 h-4" />, color: 'bg-[#C5A059]/20 text-[#C5A059]' },
    { role: 'warden', label: 'Warden Portal', icon: <UserCheck className="w-4 h-4" />, color: 'bg-blue-500/20 text-blue-400' },
    { role: 'student', label: 'Student Portal', icon: <GraduationCap className="w-4 h-4" />, color: 'bg-emerald-500/20 text-emerald-400' },
    { role: 'parent', label: 'Parent Portal', icon: <HeartHandshake className="w-4 h-4" />, color: 'bg-amber-500/20 text-amber-400' }
  ];

  return (
    <header className={`sticky top-0 z-30 backdrop-blur-md border-b px-3 sm:px-4 lg:px-6 py-3 flex items-center justify-between transition-colors duration-200 ${
      darkMode 
        ? 'bg-[#16191E]/95 border-[#2A2D35]' 
        : 'bg-white/95 border-slate-200 shadow-sm text-slate-900'
    }`}>
      {/* Return / Back Button & App Branding */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Universal Return Button */}
        {onGoBack && (
          <button
            onClick={onGoBack}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all shadow-md group shrink-0 ${
              darkMode
                ? 'bg-[#1F232A] hover:bg-[#C5A059] text-[#C5A059] hover:text-[#0F1115] border-[#2A2D35] hover:border-[#C5A059]'
                : 'bg-slate-100 hover:bg-[#C5A059] text-slate-800 hover:text-[#0F1115] border-slate-300 hover:border-[#C5A059]'
            }`}
            title={activeTab === 'dashboard' ? 'Return to Login Portal' : `Return to ${previousTabName || 'Previous Page'}`}
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span className="hidden sm:inline">
              {activeTab === 'dashboard' ? 'Return to Login' : 'Return'}
            </span>
          </button>
        )}

        <KaheLogo size="sm" />
        <div>
          <h1 className={`font-serif italic text-sm sm:text-base lg:text-xl font-medium leading-tight tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Smart Hostel
          </h1>
          <p className={`text-[10px] sm:text-[11px] font-medium hidden md:block ${
            darkMode ? 'text-[#8E9299]' : 'text-slate-500'
          }`}>
            KAHE University — Karpagam Academy of Higher Education
          </p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 lg:gap-3">
        {/* QR Scanner Quick Button (for Warden) */}
        {role === 'warden' && (
          <button
            onClick={onOpenQrScanner}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
              darkMode
                ? 'bg-[#1F232A] text-[#C5A059] hover:bg-[#C5A059]/10 border-[#2A2D35] hover:border-[#C5A059]/40'
                : 'bg-slate-100 text-[#0F1115] hover:bg-amber-50 border-slate-300 hover:border-[#C5A059]'
            }`}
            title="Scan Student Attendance QR"
          >
            <Camera className="w-4 h-4 text-[#C5A059]" />
            <span className="hidden sm:inline font-semibold">Scan QR</span>
          </button>
        )}

        {/* AI Assistant Button */}
        <button
          onClick={onOpenAiAssistant}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-[#0F1115] text-xs font-bold shadow-md shadow-[#C5A059]/15 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">AI Helper</span>
        </button>

        {/* Sun (Bright Mode) & Moon (Dark Mode) Toggle Buttons */}
        <div className={`flex items-center p-1 rounded-xl border transition-all ${
          darkMode ? 'bg-[#1F232A] border-[#2A2D35]' : 'bg-slate-100 border-slate-300'
        }`}>
          <button
            type="button"
            onClick={() => setDarkMode(false)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
              !darkMode
                ? 'bg-amber-500 text-white shadow-md ring-2 ring-amber-300'
                : 'text-[#8E9299] hover:text-white'
            }`}
            title="Switch to Bright / Light Mode"
          >
            <Sun className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Bright</span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode(true)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
              darkMode
                ? 'bg-[#C5A059] text-[#0F1115] shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="Switch to Dark Mode"
          >
            <Moon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Dark</span>
          </button>
        </div>

        {/* Notifications Bell */}
        <button
          onClick={onOpenNotifications}
          className={`relative p-2 rounded-xl border transition-colors ${
            darkMode
              ? 'text-[#8E9299] hover:text-white hover:bg-[#1F232A] border-transparent hover:border-[#2A2D35]'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 border-transparent hover:border-slate-300'
          }`}
          title="In-App Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#C5A059] rounded-full ring-2 ring-[#0F1115] animate-ping" />
          )}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#C5A059] text-[#0F1115] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Profile Badge & Role Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className={`flex items-center gap-2.5 p-1.5 rounded-xl transition-colors border ${
              darkMode
                ? 'hover:bg-[#1F232A] border-transparent hover:border-[#2A2D35]'
                : 'hover:bg-slate-100 border-transparent hover:border-slate-300'
            }`}
          >
            <img
              src={user?.profilePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
              alt={user?.name || 'User'}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-[#C5A059]/40"
            />
            <div className="text-left hidden lg:block">
              <div className={`text-xs font-semibold leading-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {user?.name || 'User'}
              </div>
              <div className={`text-[10px] capitalize ${
                darkMode ? 'text-[#8E9299]' : 'text-slate-500'
              }`}>
                {role}
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#8E9299]" />
          </button>

          {/* Profile Dropdown */}
          {showRoleDropdown && (
            <div
              className={`absolute right-0 mt-2 w-52 rounded-2xl shadow-2xl border py-2 z-50 animate-in fade-in slide-in-from-top-2 ${
                darkMode 
                  ? 'bg-[#16191E] border-[#2A2D35]' 
                  : 'bg-white border-slate-200'
              }`}
              onClick={() => setShowRoleDropdown(false)}
            >
              <div className={`px-3.5 py-2 border-b ${darkMode ? 'border-[#2A2D35]' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="relative group cursor-pointer" onClick={(e) => {
                    e.stopPropagation();
                    setShowRoleDropdown(false);
                    setIsProfilePhotoModalOpen(true);
                  }}>
                    <img
                      src={user?.profilePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                      alt={user?.name || 'User'}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-[#C5A059]"
                    />
                    <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-semibold truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}>{user?.name}</p>
                    <p className={`text-[11px] truncate ${darkMode ? 'text-[#8E9299]' : 'text-slate-500'}`}>{user?.email}</p>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#C5A059] bg-[#C5A059]/10 px-2 py-0.5 rounded-md font-bold border border-[#C5A059]/20">
                    {role} Role
                  </span>
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowRoleDropdown(false);
                    setIsProfilePhotoModalOpen(true);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold transition-colors ${
                    darkMode ? 'text-slate-200 hover:bg-white/5' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <Camera className="w-4 h-4 text-[#C5A059]" />
                  <span>Change Profile Photo</span>
                </button>
              </div>

              <div className={`border-t pt-1 ${darkMode ? 'border-[#2A2D35]' : 'border-slate-200'}`}>
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Change Profile Photo Modal */}
      <ProfilePhotoModal
        isOpen={isProfilePhotoModalOpen}
        onClose={() => setIsProfilePhotoModalOpen(false)}
      />
    </header>
  );
};
