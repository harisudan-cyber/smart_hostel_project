import React, { useState } from 'react';
import { Student, ComplaintCategory, PriorityLevel, Complaint } from '../../types';
import { X, AlertCircle, Send, Sparkles } from 'lucide-react';

interface ComplaintFormProps {
  isOpen: boolean;
  onClose: () => void;
  student: Student | null;
  onSubmitComplaint: (complaint: Omit<Complaint, 'id' | 'ticketNo' | 'status' | 'createdAt' | 'updatedAt'>) => Promise<void>;
}

export const ComplaintForm: React.FC<ComplaintFormProps> = ({
  isOpen,
  onClose,
  student,
  onSubmitComplaint
}) => {
  const [category, setCategory] = useState<ComplaintCategory>('room');
  const [priority, setPriority] = useState<PriorityLevel>('medium');
  const [description, setDescription] = useState('');

  if (!isOpen || !student) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    await onSubmitComplaint({
      studentId: student.id,
      studentName: student.name,
      roomNumber: student.roomNumber,
      blockName: student.hostelBlockName,
      category,
      priority,
      description
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-500" />
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Submit Hostel Maintenance Ticket</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Issue Category *</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value as ComplaintCategory)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="room">Room Maintenance & Furniture</option>
              <option value="electricity">Electricity & Lighting</option>
              <option value="water">Water Supply & Geyser</option>
              <option value="internet">Wi-Fi & Network Connectivity</option>
              <option value="food">Food Quality / Mess Issues</option>
              <option value="cleaning">Cleaning & Hygiene</option>
              <option value="security">Security Concerns</option>
              <option value="warden">Warden Assistance</option>
              <option value="other">Other General Issue</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Priority Level</label>
            <select
              value={priority}
              onChange={e => setPriority(e.target.value as PriorityLevel)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="low">Low - Minor Issue</option>
              <option value="medium">Medium - Standard Repair</option>
              <option value="high">High - Urgent Attention Needed</option>
              <option value="urgent">Urgent - Immediate Safety / Leakage Risk</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Problem Description *</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe the problem, location in room, or malfunction..."
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            />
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
              className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" /> File Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
