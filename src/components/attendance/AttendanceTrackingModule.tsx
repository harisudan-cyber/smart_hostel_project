import React, { useState } from 'react';
import { AttendanceRecord, Student, UserRole } from '../../types';
import { QrCode, Search, Calendar, CheckCircle2, ShieldAlert, Clock, UserCheck } from 'lucide-react';

interface AttendanceTrackingModuleProps {
  attendance: AttendanceRecord[];
  students: Student[];
  role: UserRole;
  onOpenQrScanner?: () => void;
  onMarkManualAttendance?: (studentId: string, status: 'present' | 'absent' | 'late') => Promise<void>;
}

export const AttendanceTrackingModule: React.FC<AttendanceTrackingModuleProps> = ({
  attendance,
  students,
  role,
  onOpenQrScanner,
  onMarkManualAttendance
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));

  const filteredAttendance = attendance.filter(a => {
    const matchesSearch =
      a.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.registerNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.roomNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-serif italic font-medium dark:text-white text-slate-900 flex items-center gap-2">
              QR-Based Attendance & Gate Log Audit
            </h2>
            <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">
              Real-time scanner check-ins, curfew tracking, and block roll calls
            </p>
          </div>
        </div>

        {role === 'warden' && onOpenQrScanner && (
          <button
            onClick={onOpenQrScanner}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs transition-all shadow-md shrink-0"
          >
            <QrCode className="w-4 h-4" /> Open Gate Scanner Modal
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search student name, register number or room..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
          />
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={e => setSelectedDate(e.target.value)}
          className="px-3.5 py-2.5 text-xs rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059] shrink-0"
        />
      </div>

      {/* Table */}
      <div className="dark:bg-[#16191E] bg-white rounded-3xl border dark:border-[#2A2D35] border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="dark:bg-[#0F1115] bg-slate-50 border-b dark:border-[#2A2D35] border-slate-200 dark:text-[#8E9299] text-slate-500 uppercase font-semibold">
              <tr>
                <th className="p-4">Student</th>
                <th className="p-4">Register No</th>
                <th className="p-4">Block & Room</th>
                <th className="p-4">Check-in Time</th>
                <th className="p-4">Method</th>
                <th className="p-4">Status</th>
                <th className="p-4">Verified By</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-[#2A2D35] divide-slate-100">
              {filteredAttendance.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No attendance records found for this query.
                  </td>
                </tr>
              ) : (
                filteredAttendance.map(record => (
                  <tr key={record.id} className="dark:hover:bg-white/5 hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold dark:text-white text-slate-900">{record.studentName}</td>
                    <td className="p-4 font-mono dark:text-slate-300 text-slate-600">{record.registerNumber}</td>
                    <td className="p-4 dark:text-slate-300 text-slate-600">
                      {record.blockName} ({record.roomNumber})
                    </td>
                    <td className="p-4 font-mono dark:text-slate-300 text-slate-600">{record.time}</td>
                    <td className="p-4 uppercase font-mono text-[10px] text-[#C5A059] font-bold">
                      {record.method}
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[11px] font-semibold">
                        <CheckCircle2 className="w-3 h-3" /> Present
                      </span>
                    </td>
                    <td className="p-4 dark:text-slate-400 text-slate-500">{record.markedByWardenName}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
