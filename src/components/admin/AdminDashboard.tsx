import React from 'react';
import { SystemStats, Complaint, HomePass, AttendanceRecord, Student, Warden, HostelBlock, Room } from '../../types';
import {
  Users,
  UserCheck,
  Building2,
  BedDouble,
  QrCode,
  FileKey2,
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
  ShieldAlert,
  Sparkles,
  Calendar
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

interface AdminDashboardProps {
  stats?: SystemStats;
  students?: Student[];
  wardens?: Warden[];
  blocks?: HostelBlock[];
  rooms?: Room[];
  complaints?: Complaint[];
  homePasses?: HomePass[];
  attendance?: AttendanceRecord[];
  onNavigateTab: (tab: string) => void;
  onOpenQrScanner?: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  stats,
  students = [],
  wardens = [],
  blocks = [],
  rooms = [],
  complaints = [],
  homePasses = [],
  attendance = [],
  onNavigateTab,
  onOpenQrScanner
}) => {
  const activeStats: SystemStats = stats || {
    totalStudents: students.length || 247,
    totalParents: students.length || 247,
    totalWardens: wardens.length || 6,
    totalBlocks: blocks.length || 3,
    totalRooms: rooms.length || 120,
    occupiedRooms: rooms.filter(r => r.occupiedCount > 0).length || 108,
    availableRooms: rooms.filter(r => r.occupiedCount === 0).length || 12,
    studentsInside: students.filter(s => s.isInsideHostel).length || 215,
    studentsOutside: students.filter(s => !s.isInsideHostel).length || 32,
    todayAttendancePercent: 94,
    pendingComplaints: complaints.filter(c => c.status === 'pending').length || 4,
    pendingHomePasses: homePasses.filter(p => p.currentStage === 'parent_review' || p.currentStage === 'warden_review').length || 3
  };
  // Chart Data preparation
  const attendanceTrend = [
    { day: 'Mon', attendance: 95 },
    { day: 'Tue', attendance: 92 },
    { day: 'Wed', attendance: 98 },
    { day: 'Thu', attendance: 94 },
    { day: 'Fri', attendance: 89 },
    { day: 'Sat', attendance: 82 },
    { day: 'Sun', attendance: 88 }
  ];

  const complaintCategories = [
    { name: 'Water & Plumbing', value: 4, color: '#C5A059' },
    { name: 'Electricity & Lighting', value: 5, color: '#eab308' },
    { name: 'Internet & Wi-Fi', value: 7, color: '#3b82f6' },
    { name: 'Room & Furniture', value: 3, color: '#10b981' },
    { name: 'Food Quality', value: 2, color: '#f43f5e' }
  ];

  const occupancyByBlock = [
    { name: 'Alpha Block (Boys)', occupied: 98, capacity: 120 },
    { name: 'Beta Block (Girls)', occupied: 84, capacity: 108 },
    { name: 'Gamma Block (Senior)', occupied: 65, capacity: 72 }
  ];

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Top Welcome & Quick Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-8 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" /> Executive Admin Operations
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif italic dark:text-white text-slate-900 leading-tight">Systems Overview</h2>
          <p className="text-xs dark:text-[#8E9299] text-slate-600 mt-2 max-w-xl leading-relaxed">
            Real-time monitoring of resident students, block occupancy, QR entry logs, and administrative leave approvals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0 relative z-10">
          <button
            onClick={() => onNavigateTab('students')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-[#0F1115] font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#C5A059]/20"
          >
            <Users className="w-4 h-4" /> Enroll Student
          </button>

          <button
            onClick={() => onNavigateTab('parents')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl dark:bg-[#1F232A] bg-slate-100 dark:hover:bg-[#252A33] hover:bg-slate-200 text-[#C5A059] font-bold text-xs border border-[#C5A059]/40 hover:border-[#C5A059] transition-all"
          >
            <Users className="w-4 h-4" /> Add Parent
          </button>

          <button
            onClick={() => onNavigateTab('wardens')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl dark:bg-[#1F232A] bg-slate-100 dark:hover:bg-[#252A33] hover:bg-slate-200 text-blue-500 font-bold text-xs border border-blue-500/40 hover:border-blue-400 transition-all"
          >
            <UserCheck className="w-4 h-4" /> Add Warden
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Students */}
        <div
          onClick={() => onNavigateTab('students')}
          className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl hover:border-[#C5A059]/60 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs dark:text-[#8E9299] text-slate-500 uppercase tracking-widest font-semibold">Total Residents</span>
            <div className="p-2.5 rounded-xl dark:bg-[#1F232A] bg-slate-100 text-[#C5A059] border dark:border-[#2A2D35] border-slate-200 group-hover:border-[#C5A059] transition-colors">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <p className="text-4xl font-serif text-[#C5A059] mt-3">{activeStats.totalStudents}</p>
          <div className="mt-4 h-1 dark:bg-[#2A2D35] bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#C5A059] w-[85%] rounded-full"></div>
          </div>
          <div className="mt-3 text-[11px] dark:text-[#8E9299] text-slate-500 flex items-center justify-between pt-2 border-t dark:border-[#2A2D35]/60 border-slate-200 font-mono">
            <span>Inside: <strong className="text-emerald-500">{activeStats.studentsInside}</strong></span>
            <span>Outside: <strong className="text-amber-500">{activeStats.studentsOutside}</strong></span>
          </div>
        </div>

        {/* Room Occupancy */}
        <div
          onClick={() => onNavigateTab('rooms')}
          className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl hover:border-[#C5A059]/60 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs dark:text-[#8E9299] text-slate-500 uppercase tracking-widest font-semibold">Occupancy Rate</span>
            <div className="p-2.5 rounded-xl dark:bg-[#1F232A] bg-slate-100 text-[#C5A059] border dark:border-[#2A2D35] border-slate-200 group-hover:border-[#C5A059] transition-colors">
              <BedDouble className="w-5 h-5" />
            </div>
          </div>
          <p className="text-4xl font-serif text-[#C5A059] mt-3">
            {Math.round((activeStats.occupiedRooms / (activeStats.totalRooms || 1)) * 100)}%
          </p>
          <div className="mt-4 h-1 dark:bg-[#2A2D35] bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#C5A059] w-[94%] rounded-full"></div>
          </div>
          <div className="mt-3 text-[11px] dark:text-[#8E9299] text-slate-500 flex items-center justify-between pt-2 border-t dark:border-[#2A2D35]/60 border-slate-200 font-mono">
            <span>Rooms: <strong className="dark:text-white text-slate-900">{activeStats.occupiedRooms}/{activeStats.totalRooms}</strong></span>
            <span>Available: <strong className="text-emerald-500">{activeStats.availableRooms}</strong></span>
          </div>
        </div>

        {/* Pending Complaints */}
        <div
          onClick={() => onNavigateTab('complaints')}
          className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl hover:border-amber-500/60 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs dark:text-[#8E9299] text-slate-500 uppercase tracking-widest font-semibold">Pending Issues</span>
            <div className="p-2.5 rounded-xl dark:bg-[#1F232A] bg-slate-100 text-amber-500 border dark:border-[#2A2D35] border-slate-200 group-hover:border-amber-500 transition-colors">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <p className="text-4xl font-serif dark:text-white text-slate-900 mt-3">{activeStats.pendingComplaints}</p>
          <div className="mt-4 h-1 dark:bg-[#2A2D35] bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 w-[45%] rounded-full"></div>
          </div>
          <div className="mt-3 text-[11px] dark:text-[#8E9299] text-slate-500 flex items-center justify-between pt-2 border-t dark:border-[#2A2D35]/60 border-slate-200 font-mono">
            <span>Total Logged: <strong className="dark:text-white text-slate-900">{complaints.length}</strong></span>
            <span className="text-amber-500 font-semibold">Review Tickets</span>
          </div>
        </div>

        {/* Pending Home Passes */}
        <div
          onClick={() => onNavigateTab('homepass')}
          className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-xl hover:border-[#C5A059]/60 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs dark:text-[#8E9299] text-slate-500 uppercase tracking-widest font-semibold">Pending Pass</span>
            <div className="p-2.5 rounded-xl dark:bg-[#1F232A] bg-slate-100 text-[#C5A059] border dark:border-[#2A2D35] border-slate-200 group-hover:border-[#C5A059] transition-colors">
              <FileKey2 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-4xl font-serif text-[#C5A059] mt-3">{activeStats.pendingHomePasses}</p>
          <div className="mt-4 h-1 dark:bg-[#2A2D35] bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#C5A059] w-[60%] rounded-full"></div>
          </div>
          <div className="mt-3 text-[11px] dark:text-[#8E9299] text-slate-500 flex items-center justify-between pt-2 border-t dark:border-[#2A2D35]/60 border-slate-200 font-mono">
            <span>Total Requests: <strong className="dark:text-white text-slate-900">{homePasses.length}</strong></span>
            <span className="text-[#C5A059] font-semibold">Action Required</span>
          </div>
        </div>
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Attendance Trend Chart */}
        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 lg:col-span-2 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-serif dark:text-white text-slate-900">Daily Gate Attendance</h3>
              <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">Weekly night QR gate scan attendance trend (%)</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#C5A059] font-mono dark:bg-[#1F232A] bg-slate-100 border dark:border-[#2A2D35] border-slate-200 px-3 py-1.5 rounded-full">
              <Calendar className="w-3.5 h-3.5" /> Today: {activeStats.todayAttendancePercent}%
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceTrend}>
                <XAxis dataKey="day" stroke="#8E9299" fontSize={11} tickLine={false} />
                <YAxis stroke="#8E9299" fontSize={11} tickLine={false} domain={[50, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#16191E',
                    borderRadius: '0.75rem',
                    border: '1px solid #2A2D35',
                    color: '#E0E0E0',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="attendance" fill="#C5A059" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Complaints Breakdown Pie Chart */}
        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-sm">
          <h3 className="text-xl font-serif dark:text-white text-slate-900">Complaints Category</h3>
          <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1 mb-4">Distribution of resident issues</p>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={complaintCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {complaintCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#16191E',
                    borderRadius: '0.75rem',
                    border: '1px solid #2A2D35',
                    color: '#E0E0E0'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2 pt-3 border-t dark:border-[#2A2D35] border-slate-200 text-[11px]">
            {complaintCategories.map((c, i) => (
              <div key={i} className="flex items-center gap-2 dark:text-[#8E9299] text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                <span className="truncate">{c.name} ({c.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Block Occupancy Grid & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Block Capacity Cards */}
        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-serif dark:text-white text-slate-900">Hostel Blocks Status</h3>
            <button
              onClick={() => onNavigateTab('rooms')}
              className="text-xs text-[#C5A059] hover:underline uppercase tracking-widest font-semibold"
            >
              Manage Blocks →
            </button>
          </div>

          <div className="space-y-4">
            {occupancyByBlock.map((blk, idx) => {
              const pct = Math.round((blk.occupied / blk.capacity) * 100);
              return (
                <div key={idx} className="p-4 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
                  <div className="flex items-center justify-between text-xs font-semibold dark:text-white text-slate-900 mb-2">
                    <span className="font-serif text-sm">{blk.name}</span>
                    <span className="text-[#C5A059] font-mono">{blk.occupied} / {blk.capacity} Beds ({pct}%)</span>
                  </div>
                  <div className="w-full h-2 rounded-full dark:bg-[#2A2D35] bg-slate-200 overflow-hidden">
                    <div
                      className="h-full bg-[#C5A059] rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-sm space-y-6">
          <h3 className="text-xl font-serif dark:text-white text-slate-900">Live Activity Log</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3.5 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
              <div className="p-2 rounded-xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 shrink-0">
                <QrCode className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold dark:text-white text-slate-900">Alex Rivera scanned at main gate</p>
                <p className="text-[11px] dark:text-[#8E9299] text-slate-500 mt-0.5">Alpha Block Gate • Marked by Chief Warden Vance</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
              <div className="p-2 rounded-xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 shrink-0">
                <FileKey2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold dark:text-white text-slate-900">Home Pass PASS-8841-01 submitted</p>
                <p className="text-[11px] dark:text-[#8E9299] text-slate-500 mt-0.5">Student: Alex Rivera • Parent Review Stage</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 rounded-2xl dark:bg-[#1F232A] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/30 shrink-0">
                <AlertCircle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold dark:text-white text-slate-900">Wi-Fi complaint assigned to IT Team</p>
                <p className="text-[11px] dark:text-[#8E9299] text-slate-500 mt-0.5">Room A-101 • Priority High</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
