import React, { useState } from 'react';
import { Student } from '../../types';
import { QRCodeSVG } from 'qrcode.react';
import {
  Users,
  Search,
  Plus,
  QrCode,
  Download,
  Printer,
  X,
  Building2,
  Phone,
  Mail,
  Edit2,
  UserX,
  UserCheck,
  CheckCircle2,
  ShieldAlert,
  Trash2,
  AlertTriangle
} from 'lucide-react';

interface StudentManagementProps {
  students: Student[];
  onAddStudent: (student: Omit<Student, 'id' | 'userId' | 'qrCode' | 'isInsideHostel'>) => Promise<void>;
  onUpdateStudent: (id: string, updates: Partial<Student>) => Promise<void>;
  onDeleteStudent?: (id: string) => Promise<void>;
}

export const StudentManagement: React.FC<StudentManagementProps> = ({
  students,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [blockFilter, setBlockFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    registerNumber: '',
    department: 'Computer Science & Engineering',
    year: '1st Year',
    phone: '',
    email: '',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    emergencyContact: '',
    bloodGroup: 'O+',
    hostelBlockId: 'blk_alpha',
    hostelBlockName: 'Alpha Block (Boys)',
    roomNumber: 'A-101',
    bedNumber: 'A-101-3',
    profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    admissionDate: new Date().toISOString().slice(0, 10),
    parentId: `prt_${Date.now()}`
  });

  const filteredStudents = students.filter(s => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.registerNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.roomNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBlock = blockFilter === 'all' || s.hostelBlockId === blockFilter;
    return matchesSearch && matchesBlock;
  });

  const handleSubmitNewStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.registerNumber) return;
    await onAddStudent({
      ...formData,
      accountStatus: 'active'
    });
    setIsAddModalOpen(false);
    setFormData({
      name: '',
      registerNumber: '',
      department: 'Computer Science & Engineering',
      year: '1st Year',
      phone: '',
      email: '',
      parentName: '',
      parentPhone: '',
      parentEmail: '',
      emergencyContact: '',
      bloodGroup: 'O+',
      hostelBlockId: 'blk_alpha',
      hostelBlockName: 'Alpha Block (Boys)',
      roomNumber: 'A-101',
      bedNumber: 'A-101-3',
      profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
      admissionDate: new Date().toISOString().slice(0, 10),
      parentId: `prt_${Date.now()}`
    });
  };

  const handleToggleStatus = async (student: Student) => {
    const newStatus = student.accountStatus === 'active' ? 'inactive' : 'active';
    await onUpdateStudent(student.id, { accountStatus: newStatus });
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-serif italic font-medium dark:text-white text-slate-900 flex items-center gap-2">
              Resident Student Management
            </h2>
            <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">
              Directory of enrolled students, room assignments, emergency profiles, and unique attendance QR codes
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs shadow-md transition-all shrink-0"
        >
          <Plus className="w-4 h-4" /> Enroll New Student
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by student name, register number, department or room..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
          />
        </div>

        <select
          value={blockFilter}
          onChange={e => setBlockFilter(e.target.value)}
          className="px-3.5 py-2.5 text-xs rounded-xl border dark:bg-[#0F1115] bg-white dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059] shrink-0"
        >
          <option value="all">All Hostel Blocks</option>
          <option value="blk_alpha">Alpha Block (Boys)</option>
          <option value="blk_beta">Beta Block (Girls)</option>
          <option value="blk_gamma">Gamma Block (Senior)</option>
        </select>
      </div>

      {/* Table List */}
      <div className="dark:bg-[#16191E] bg-white rounded-3xl border dark:border-[#2A2D35] border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="dark:bg-[#0F1115] bg-slate-50 border-b dark:border-[#2A2D35] border-slate-200 dark:text-[#8E9299] text-slate-500 uppercase font-semibold">
              <tr>
                <th className="p-4">Student Details</th>
                <th className="p-4">Reg Number</th>
                <th className="p-4">Dept & Year</th>
                <th className="p-4">Room & Bed</th>
                <th className="p-4">Contact & Parent</th>
                <th className="p-4">Gate Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-[#2A2D35] divide-slate-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No matching student records found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map(student => (
                  <tr key={student.id} className="dark:hover:bg-white/5 hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={student.profilePhoto}
                          alt={student.name}
                          className="w-10 h-10 rounded-full object-cover ring-2 dark:ring-[#2A2D35] ring-slate-200"
                        />
                        <div>
                          <p className="font-bold dark:text-white text-slate-900 text-xs">{student.name}</p>
                          <p className="text-[11px] text-slate-400">Blood: {student.bloodGroup}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 font-mono dark:text-slate-300 text-slate-700 font-semibold">
                      {student.registerNumber}
                    </td>

                    <td className="p-4 dark:text-slate-300 text-slate-600">
                      <div>{student.department}</div>
                      <div className="text-[11px] text-slate-400">{student.year}</div>
                    </td>

                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 font-semibold">
                        <Building2 className="w-3 h-3" />
                        {student.roomNumber} ({student.hostelBlockName.split(' ')[0]})
                      </span>
                    </td>

                    <td className="p-4 dark:text-slate-300 text-slate-600">
                      <div>{student.phone}</div>
                      <div className="text-[11px] text-slate-400">Parent: {student.parentName} ({student.parentPhone})</div>
                    </td>

                    <td className="p-4">
                      {student.isInsideHostel ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[11px] font-semibold">
                          <CheckCircle2 className="w-3 h-3" /> Inside Hostel
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[11px] font-semibold">
                          <ShieldAlert className="w-3 h-3" /> Outside Hostel
                        </span>
                      )}
                    </td>

                    <td className="p-3.5">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedStudent(student)}
                          className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors"
                          title="View Profile & Digital QR Pass"
                        >
                          <QrCode className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(student)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            student.accountStatus === 'active'
                              ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 hover:bg-amber-100'
                              : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100'
                          }`}
                          title={student.accountStatus === 'active' ? 'Deactivate Account' : 'Activate Account'}
                        >
                          {student.accountStatus === 'active' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                        </button>
                        {onDeleteStudent && (
                          <button
                            onClick={() => setStudentToDelete(student)}
                            className="p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors"
                            title="Delete Student Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Digital Student Profile & QR Card Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="dark:bg-[#16191E] bg-white rounded-3xl max-w-lg w-full shadow-2xl border dark:border-[#2A2D35] border-slate-200 overflow-hidden">
            <div className="p-4 border-b dark:border-[#2A2D35] border-slate-100 flex items-center justify-between dark:bg-[#0F1115] bg-slate-50">
              <h3 className="font-bold dark:text-white text-slate-900 text-sm">
                Digital Residence Identity Pass
              </h3>
              <button
                onClick={() => setSelectedStudent(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 text-center space-y-4">
              <div className="inline-block p-1 rounded-full ring-4 ring-[#C5A059]/30 bg-white">
                <img
                  src={selectedStudent.profilePhoto}
                  alt={selectedStudent.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
              </div>

              <div>
                <h4 className="font-extrabold text-lg dark:text-white text-slate-900">{selectedStudent.name}</h4>
                <p className="text-xs text-[#C5A059] font-mono font-semibold">
                  {selectedStudent.registerNumber}
                </p>
                <p className="text-xs dark:text-slate-400 text-slate-500 mt-0.5">
                  {selectedStudent.department} • {selectedStudent.year}
                </p>
              </div>

              {/* QR Code Container */}
              <div className="p-4 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 inline-block shadow-inner">
                <QRCodeSVG value={selectedStudent.qrCode} size={150} level="H" includeMargin />
                <p className="text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-400 mt-2">
                  {selectedStudent.qrCode}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left text-xs p-3.5 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200">
                <div>
                  <span className="text-slate-400 text-[10px] block">Hostel Block & Room</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {selectedStudent.hostelBlockName} - {selectedStudent.roomNumber}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Emergency Contact</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedStudent.emergencyContact}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Parent Details</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedStudent.parentName}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] block">Blood Group</span>
                  <span className="font-semibold text-[#C5A059]">{selectedStudent.bloodGroup}</span>
                </div>
              </div>
            </div>

            <div className="p-4 border-t dark:border-[#2A2D35] border-slate-100 dark:bg-[#0F1115] bg-slate-50 flex justify-end gap-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
              >
                <Printer className="w-4 h-4" /> Print Pass
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Student Form Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">New Student Enrollment</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitNewStudent} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Student Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                    placeholder="e.g. Jordan Miller"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Register Number *</label>
                  <input
                    type="text"
                    required
                    value={formData.registerNumber}
                    onChange={e => setFormData({ ...formData, registerNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                    placeholder="e.g. CS2026-9042"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Department</label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={e => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Year of Study</label>
                  <select
                    value={formData.year}
                    onChange={e => setFormData({ ...formData, year: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Student Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Hostel Block</label>
                  <select
                    value={formData.hostelBlockId}
                    onChange={e => {
                      const name = e.target.value === 'blk_alpha' ? 'Alpha Block (Boys)' : e.target.value === 'blk_beta' ? 'Beta Block (Girls)' : 'Gamma Block (Senior)';
                      setFormData({ ...formData, hostelBlockId: e.target.value, hostelBlockName: name });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="blk_alpha">Alpha Block (Boys)</option>
                    <option value="blk_beta">Beta Block (Girls)</option>
                    <option value="blk_gamma">Gamma Block (Senior)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Room Number</label>
                  <input
                    type="text"
                    value={formData.roomNumber}
                    onChange={e => setFormData({ ...formData, roomNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Parent Name</label>
                  <input
                    type="text"
                    value={formData.parentName}
                    onChange={e => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Parent Phone</label>
                  <input
                    type="text"
                    value={formData.parentPhone}
                    onChange={e => setFormData({ ...formData, parentPhone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl"
                >
                  Confirm Enrollment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Delete Confirmation Modal */}
      {studentToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#16191E] rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-[#2A2D35] overflow-hidden">
            <div className="p-5 border-b border-slate-100 dark:border-[#2A2D35] flex items-center justify-between dark:bg-[#0F1115] bg-slate-50">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
                <AlertTriangle className="w-5 h-5" /> Delete Student Record
              </div>
              <button onClick={() => setStudentToDelete(null)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-xs">
              <p className="dark:text-slate-300 text-slate-700">
                Are you sure you want to permanently delete <strong className="dark:text-white text-slate-900">{studentToDelete.name}</strong> ({studentToDelete.registerNumber})?
              </p>
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 space-y-1 text-[11px]">
                <p className="font-semibold">⚠️ Warning:</p>
                <p>This will remove the student profile, associated login account, and gate access authorizations permanently.</p>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setStudentToDelete(null)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={async () => {
                    if (!onDeleteStudent || !studentToDelete) return;
                    setIsDeleting(true);
                    await onDeleteStudent(studentToDelete.id);
                    setIsDeleting(false);
                    setStudentToDelete(null);
                  }}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-colors flex items-center gap-1.5"
                >
                  {isDeleting ? 'Deleting...' : 'Delete Student'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
