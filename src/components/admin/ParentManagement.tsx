import React, { useState } from 'react';
import { Parent, Student } from '../../types';
import { HeartHandshake, Plus, Search, Phone, Mail, UserCheck, GraduationCap, X, CheckCircle2, Trash2, AlertTriangle } from 'lucide-react';

interface ParentManagementProps {
  parents: Parent[];
  students: Student[];
  onAddParent: (parent: Omit<Parent, 'id' | 'userId'>) => Promise<void>;
  onDeleteParent?: (id: string) => Promise<void>;
}

export const ParentManagement: React.FC<ParentManagementProps> = ({
  parents,
  students,
  onAddParent,
  onDeleteParent
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [parentToDelete, setParentToDelete] = useState<Parent | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    studentId: students[0]?.id || '',
    studentName: students[0]?.name || '',
    studentRegisterNo: students[0]?.registerNumber || ''
  });

  const filteredParents = parents.filter(p => {
    const q = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.phone.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      p.studentName.toLowerCase().includes(q) ||
      p.studentRegisterNo.toLowerCase().includes(q)
    );
  });

  const handleStudentSelect = (studentId: string) => {
    const st = students.find(s => s.id === studentId);
    if (st) {
      setFormData({
        ...formData,
        studentId: st.id,
        studentName: st.name,
        studentRegisterNo: st.registerNumber
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    await onAddParent(formData);
    setIsAddModalOpen(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      studentId: students[0]?.id || '',
      studentName: students[0]?.name || '',
      studentRegisterNo: students[0]?.registerNumber || ''
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-serif italic dark:text-white text-slate-900 flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-[#C5A059]" />
            Parent & Guardian Registry
          </h2>
          <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">
            Admin Management Directory for registered parent accounts, phone contacts, and student linkages
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 text-xs font-bold uppercase tracking-wider transition-all shrink-0 shadow-md"
        >
          <Plus className="w-4 h-4" /> Register New Parent
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          placeholder="Search parents by name, phone, email or student register number..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 text-xs rounded-2xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059] dark:placeholder-[#8E9299] placeholder-slate-400"
        />
      </div>

      {/* Parents Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredParents.length === 0 ? (
          <div className="col-span-full p-8 text-center dark:text-[#8E9299] text-slate-500 dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 rounded-3xl">
            No matching parent records found in directory.
          </div>
        ) : (
          filteredParents.map(parent => (
            <div
              key={parent.id}
              className="p-6 rounded-3xl dark:bg-[#16191E] bg-white border dark:border-[#2A2D35] border-slate-200 shadow-sm hover:border-[#C5A059]/50 transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 flex items-center justify-center font-bold shrink-0">
                    <HeartHandshake className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg dark:text-white text-slate-900 font-medium truncate">{parent.name}</h3>
                    <p className="text-xs text-[#C5A059] font-mono flex items-center gap-1 mt-0.5">
                      <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                      Parent of {parent.studentName} ({parent.studentRegisterNo})
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs dark:text-[#8E9299] text-slate-600 pt-3 border-t dark:border-[#2A2D35]/80 border-slate-100 font-mono">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span className="dark:text-white text-slate-800">{parent.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span className="dark:text-white text-slate-800 truncate">{parent.email}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t dark:border-[#2A2D35]/80 border-slate-100 flex items-center justify-between text-[11px] font-mono dark:text-[#8E9299] text-slate-500">
                <span className="flex items-center gap-1 text-emerald-500 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Portal Active
                </span>
                <div className="flex items-center gap-2">
                  <span>ID: {parent.id}</span>
                  {onDeleteParent && (
                    <button
                      onClick={() => setParentToDelete(parent)}
                      className="p-1 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors ml-1"
                      title="Delete Parent Account"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Parent Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="dark:bg-[#16191E] bg-white rounded-3xl max-w-md w-full shadow-2xl border dark:border-[#2A2D35] border-slate-200 overflow-hidden">
            <div className="p-5 border-b dark:border-[#2A2D35] border-slate-100 flex items-center justify-between dark:bg-[#1F232A] bg-slate-50">
              <h3 className="font-serif text-lg dark:text-white text-slate-900 font-medium">Register New Parent Account</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 dark:text-[#8E9299] uppercase tracking-wider mb-1.5">
                  Parent Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Robert Rivera"
                  className="w-full px-3.5 py-2.5 rounded-xl border dark:border-[#2A2D35] border-slate-200 dark:bg-[#0F1115] bg-slate-50 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-[#8E9299] uppercase tracking-wider mb-1.5">
                  Phone Number (Login Identifier) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +1 (555) 011-9876"
                  className="w-full px-3.5 py-2.5 rounded-xl border dark:border-[#2A2D35] border-slate-200 dark:bg-[#0F1115] bg-slate-50 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-[#8E9299] uppercase tracking-wider mb-1.5">
                  Email Address (Login Identifier) *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. robert.rivera@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border dark:border-[#2A2D35] border-slate-200 dark:bg-[#0F1115] bg-slate-50 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 dark:text-[#8E9299] uppercase tracking-wider mb-1.5">
                  Link Associated Resident Student *
                </label>
                <select
                  value={formData.studentId}
                  onChange={e => handleStudentSelect(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border dark:border-[#2A2D35] border-slate-200 dark:bg-[#0F1115] bg-slate-50 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                >
                  {students.map(st => (
                    <option key={st.id} value={st.id}>
                      {st.name} ({st.registerNumber} - {st.roomNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 border-t dark:border-[#2A2D35] border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 text-slate-500 dark:text-[#8E9299] hover:text-slate-800 dark:hover:text-white rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#C5A059] hover:bg-[#b08d48] text-slate-950 font-bold uppercase tracking-wider rounded-xl transition-all"
                >
                  Register Parent
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Delete Confirmation Modal */}
      {parentToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#16191E] rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-[#2A2D35] overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-[#2A2D35] flex items-center justify-between dark:bg-[#0F1115] bg-slate-50">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
                <AlertTriangle className="w-5 h-5" /> Delete Parent Account
              </div>
              <button onClick={() => setParentToDelete(null)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-xs">
              <p className="dark:text-slate-300 text-slate-700">
                Are you sure you want to permanently delete parent record for <strong className="dark:text-white text-slate-900">{parentToDelete.name}</strong> (Parent of {parentToDelete.studentName})?
              </p>
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 space-y-1 text-[11px]">
                <p className="font-semibold">⚠️ Warning:</p>
                <p>This will remove the parent directory entry and revoke portal access for this guardian.</p>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setParentToDelete(null)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={async () => {
                    if (!onDeleteParent || !parentToDelete) return;
                    setIsDeleting(true);
                    await onDeleteParent(parentToDelete.id);
                    setIsDeleting(false);
                    setParentToDelete(null);
                  }}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-colors flex items-center gap-1.5"
                >
                  {isDeleting ? 'Deleting...' : 'Delete Parent'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
