import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { KaheLogo } from './KaheLogo';
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Building2,
  QrCode,
  UtensilsCrossed,
  AlertCircle,
  FileKey2,
  Boxes,
  Wrench,
  Megaphone,
  FileSpreadsheet,
  BookOpen,
  Heart,
  PackageSearch
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  counts?: {
    pendingComplaints?: number;
    pendingPasses?: number;
  };
  darkMode?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, counts }) => {
  const { role } = useAuth();

  const getNavItems = () => {
    switch (role) {
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'students', label: 'Student Directory', icon: <Users className="w-4 h-4" /> },
          { id: 'parents', label: 'Parent Directory', icon: <Heart className="w-4 h-4" /> },
          { id: 'wardens', label: 'Warden Staff', icon: <UserCheck className="w-4 h-4" /> },
          { id: 'rooms', label: 'Blocks & Rooms', icon: <Building2 className="w-4 h-4" /> },
          { id: 'attendance', label: 'Attendance Records', icon: <QrCode className="w-4 h-4" /> },
          { id: 'homepass', label: 'Home Passes', icon: <FileKey2 className="w-4 h-4" />, badge: counts?.pendingPasses },
          { id: 'complaints', label: 'Complaints Hub', icon: <AlertCircle className="w-4 h-4" />, badge: counts?.pendingComplaints },
          { id: 'food', label: 'Food & Mess Menu', icon: <UtensilsCrossed className="w-4 h-4" /> },
          { id: 'inventory', label: 'Hostel Assets', icon: <Boxes className="w-4 h-4" /> },
          { id: 'maintenance', label: 'Maintenance Tasks', icon: <Wrench className="w-4 h-4" /> },
          { id: 'announcements', label: 'Announcements', icon: <Megaphone className="w-4 h-4" /> },
          { id: 'lostfound', label: 'Lost & Found', icon: <PackageSearch className="w-4 h-4" /> },
          { id: 'reports', label: 'Reports & Export', icon: <FileSpreadsheet className="w-4 h-4" /> },
          { id: 'rules', label: 'Rules & Contacts', icon: <BookOpen className="w-4 h-4" /> }
        ];

      case 'warden':
        return [
          { id: 'dashboard', label: 'Block Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'attendance', label: 'Mark Attendance', icon: <QrCode className="w-4 h-4" /> },
          { id: 'homepass', label: 'Pass Approvals', icon: <FileKey2 className="w-4 h-4" />, badge: counts?.pendingPasses },
          { id: 'complaints', label: 'Block Complaints', icon: <AlertCircle className="w-4 h-4" />, badge: counts?.pendingComplaints },
          { id: 'students', label: 'Assigned Students', icon: <Users className="w-4 h-4" /> },
          { id: 'food', label: 'Mess Food Menu', icon: <UtensilsCrossed className="w-4 h-4" /> },
          { id: 'lostfound', label: 'Lost & Found', icon: <PackageSearch className="w-4 h-4" /> },
          { id: 'maintenance', label: 'Maintenance Requests', icon: <Wrench className="w-4 h-4" /> },
          { id: 'announcements', label: 'Announcements', icon: <Megaphone className="w-4 h-4" /> },
          { id: 'rules', label: 'Rules & Directory', icon: <BookOpen className="w-4 h-4" /> }
        ];

      case 'student':
        return [
          { id: 'dashboard', label: 'My Student Desk', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'attendance', label: 'Attendance History', icon: <QrCode className="w-4 h-4" /> },
          { id: 'homepass', label: 'Apply Home Pass', icon: <FileKey2 className="w-4 h-4" /> },
          { id: 'complaints', label: 'File Complaint', icon: <AlertCircle className="w-4 h-4" /> },
          { id: 'food', label: 'Food Menu & Rating', icon: <UtensilsCrossed className="w-4 h-4" /> },
          { id: 'lostfound', label: 'Lost & Found', icon: <PackageSearch className="w-4 h-4" /> },
          { id: 'announcements', label: 'Hostel Notices', icon: <Megaphone className="w-4 h-4" /> },
          { id: 'rules', label: 'Rules & Contacts', icon: <BookOpen className="w-4 h-4" /> }
        ];

      case 'parent':
        return [
          { id: 'dashboard', label: 'Child Status Overview', icon: <Heart className="w-4 h-4" /> },
          { id: 'attendance', label: 'Child Attendance', icon: <QrCode className="w-4 h-4" /> },
          { id: 'homepass', label: 'Leave Approvals', icon: <FileKey2 className="w-4 h-4" />, badge: counts?.pendingPasses },
          { id: 'food', label: 'Food Menu', icon: <UtensilsCrossed className="w-4 h-4" /> },
          { id: 'lostfound', label: 'Lost & Found', icon: <PackageSearch className="w-4 h-4" /> },
          { id: 'announcements', label: 'Announcements', icon: <Megaphone className="w-4 h-4" /> },
          { id: 'rules', label: 'Emergency Contacts', icon: <BookOpen className="w-4 h-4" /> }
        ];

      default:
        return [];
    }
  };

  const items = getNavItems();

  return (
    <aside className="w-64 shrink-0 hidden md:flex flex-col justify-between py-6 px-4 min-h-[calc(100vh-61px)] transition-colors duration-200 border-r dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm">
      <div className="space-y-6">
        <div className="px-2 flex items-center gap-3">
          <KaheLogo size="sm" />
          <div className="flex flex-col">
            <span className="text-lg font-serif italic tracking-tight font-semibold dark:text-white text-slate-900 leading-tight">
              Smart Hostel
            </span>
            <span className="text-[10px] font-semibold text-[#006A38] dark:text-[#008748] tracking-wider uppercase">
              KAHE University
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-[#8E9299] mb-3">
            Navigation Menu
          </p>
          {items.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all ${
                  isActive
                    ? 'bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 font-semibold shadow-sm'
                    : 'dark:text-[#8E9299] text-slate-600 dark:hover:bg-white/5 hover:bg-slate-100 dark:hover:text-white hover:text-slate-900 border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive ? 'bg-[#C5A059] text-[#0F1115]' : 'bg-amber-500/20 text-amber-500 border border-amber-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Role Badge Footer */}
      <div className="pt-4 border-t dark:border-[#2A2D35] border-slate-200">
        <div className="p-3.5 rounded-xl flex items-center gap-3 border dark:bg-[#1F232A] bg-slate-50 dark:border-[#2A2D35] border-slate-200">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C5A059] to-[#8D6E3B] flex items-center justify-center font-bold text-[#0F1115] text-xs shadow-md">
            {role.substring(0, 2).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-[10px] text-[#8E9299] uppercase tracking-widest font-semibold">{role} Portal</p>
            <p className="text-xs font-semibold capitalize truncate dark:text-white text-slate-800">
              Active Access
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
