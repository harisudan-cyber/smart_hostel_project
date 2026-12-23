import React, { useState } from 'react';
import { Student, LeaveType, HomePass } from '../../types';
import { X, FileKey2, Calendar, MapPin, Phone, Send } from 'lucide-react';

interface HomePassRequestFormProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
  onSubmitPass: (pass: Omit<HomePass, 'id' | 'passNo' | 'parentStatus' | 'wardenStatus' | 'currentStage' | 'createdAt'>) => Promise<void>;
}

export const HomePassRequestForm: React.FC<HomePassRequestFormProps> = ({
  isOpen,
  onClose,
  student,
  onSubmitPass
}) => {
  const [leaveType, setLeaveType] = useState<LeaveType>('home_pass');
  const [reason, setReason] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10)
  );

  if (!isOpen || !student) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason || !destination) return;

    await onSubmitPass({
      studentId: student.id,
      studentName: student.name,
      registerNumber: student.registerNumber,
      roomNumber: student.roomNumber,
      blockName: student.hostelBlockName,
      parentPhone: student.parentPhone,
      parentEmail: student.parentEmail,
      reason,
      destination,
      leaveType,
      startDate,
      endDate
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <FileKey2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Apply for Digital Home Pass</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Leave Category</label>
            <select
              value={leaveType}
              onChange={e => setLeaveType(e.target.value as LeaveType)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="home_pass">Standard Home Pass</option>
              <option value="weekend_leave">Weekend Outing / Leave</option>
              <option value="emergency_leave">Emergency Family Leave</option>
              <option value="medical_leave">Medical Absence / Leave</option>
              <option value="other">Other Official Leave</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Reason for Leave *</label>
            <textarea
              required
              rows={2}
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Explain reason clearly (e.g. Family function, doctor visit...)"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Destination Address *</label>
            <input
              type="text"
              required
              value={destination}
              onChange={e => setDestination(e.target.value)}
              placeholder="e.g. 124 Oak Street, Chicago, IL"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Departure Date</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Expected Return Date</label>
              <input
                type="date"
                required
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-300 text-[11px] space-y-1">
            <p className="font-bold flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" /> Automated Parent Notification Flow
            </p>
            <p className="text-slate-600 dark:text-slate-300">
              An instant notification & SMS alert will be sent to your registered parent contact (<strong>{student.parentName} - {student.parentPhone}</strong>) for digital consent prior to Warden approval.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" /> Submit Pass Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
