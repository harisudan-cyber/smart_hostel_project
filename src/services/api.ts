/**
 * API Service Client for the Hostel Management System.
 * Talks directly to Firebase Firestore — no mock data, no localStorage fallback.
 *
 * Collections used (created automatically on first write, or you can pre-create
 * them in the Firebase console): users, students, parents, wardens, blocks, rooms,
 * attendance, foodMenu, foodFeedback, complaints, homePasses, announcements,
 * inventory, maintenance, notifications, lostItems
 */

import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where
} from 'firebase/firestore';
import { db } from '../firebase';

import {
  User,
  Student,
  Parent,
  Warden,
  HostelBlock,
  Room,
  AttendanceRecord,
  FoodMenuItem,
  FoodFeedback,
  Complaint,
  HomePass,
  Announcement,
  InventoryItem,
  MaintenanceRequest,
  AppNotification,
  SystemStats,
  LostItem
} from '../types';

// --- Generic Firestore helpers ---------------------------------------------------

async function getAll<T>(collectionName: string): Promise<T[]> {
  const snap = await getDocs(collection(db, collectionName));
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as T));
}

async function getById<T>(collectionName: string, id: string): Promise<T | null> {
  const ref = doc(db, collectionName, id);
  const snap = await getDoc(ref);
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as T) : null;
}

async function addOne<T extends { id?: string }>(collectionName: string, data: Omit<T, 'id'>): Promise<T> {
  const ref = await addDoc(collection(db, collectionName), data as any);
  return { id: ref.id, ...data } as T;
}

async function updateOne(collectionName: string, id: string, updates: Record<string, any>): Promise<void> {
  await updateDoc(doc(db, collectionName, id), updates);
}

async function deleteOne(collectionName: string, id: string): Promise<void> {
  await deleteDoc(doc(db, collectionName, id));
}

// --- API -----------------------------------------------------------------------

export const hmsApi = {
  // Auth
  login: async (identifier: string): Promise<User | null> => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanPhone = identifier.trim().replace(/[^0-9]/g, '');

    const users = await getAll<User>('users');
    return (
      users.find(u => {
        const matchEmail = u.email && u.email.toLowerCase() === cleanId;
        const userPhoneClean = u.phone ? u.phone.replace(/[^0-9]/g, '') : '';
        const matchPhone = cleanPhone && userPhoneClean && (userPhoneClean === cleanPhone || userPhoneClean.endsWith(cleanPhone));
        return matchEmail || matchPhone;
      }) || null
    );
  },

  // Users
  getUsers: async (): Promise<User[]> => getAll<User>('users'),

  // Stats
  getStats: async (): Promise<SystemStats> => {
    const [students, parents, wardens, blocks, rooms, complaints, homePasses] = await Promise.all([
      getAll<Student>('students'),
      getAll<Parent>('parents'),
      getAll<Warden>('wardens'),
      getAll<HostelBlock>('blocks'),
      getAll<Room>('rooms'),
      getAll<Complaint>('complaints'),
      getAll<HomePass>('homePasses')
    ]);

    const occupiedRoomsCount = rooms.filter(r => r.occupiedCount > 0).length;
    const totalRoomsCount = rooms.length || 0;
    const studentsInside = students.filter(s => s.isInsideHostel).length;
    const studentsOutside = students.filter(s => !s.isInsideHostel).length;
    const pendingComplaints = complaints.filter(c => c.status === 'pending').length;
    const pendingHomePasses = homePasses.filter(hp => hp.currentStage === 'parent_review' || hp.currentStage === 'warden_review').length;

    return {
      totalStudents: students.length,
      totalParents: parents.length,
      totalWardens: wardens.length,
      totalBlocks: blocks.length,
      totalRooms: totalRoomsCount,
      occupiedRooms: occupiedRoomsCount,
      availableRooms: Math.max(0, totalRoomsCount - occupiedRoomsCount),
      studentsInside,
      studentsOutside,
      todayAttendancePercent: students.length ? Math.round((studentsInside / students.length) * 100) : 0,
      pendingComplaints,
      pendingHomePasses
    };
  },

  // Students
  getStudents: async (): Promise<Student[]> => getAll<Student>('students'),

  addStudent: async (student: Omit<Student, 'id' | 'userId' | 'qrCode' | 'isInsideHostel'>): Promise<Student> => {
    const parentUserId = `usr_prt_${Date.now()}`;
    const parentId = (student as any).parentId || `prt_${Date.now()}`;

    const newStudentData = {
      ...student,
      userId: `usr_std_${Date.now()}`,
      parentId,
      accountStatus: 'active' as const,
      qrCode: `HSTL-${student.registerNumber || Date.now()}-${student.name.toUpperCase().slice(0, 4)}`,
      isInsideHostel: true
    };

    const newStudent = await addOne<Student>('students', newStudentData);

    // Auto register student login account
    const newStudentUser: Omit<User, 'id'> = {
      email: student.email || `${student.name.toLowerCase().replace(/\s+/g, '.')}@student.edu`,
      phone: student.phone || '+1 (555) 012-3000',
      name: student.name,
      role: 'student',
      accountStatus: 'active',
      studentId: newStudent.id,
      parentId,
      profilePhoto: student.profilePhoto || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250'
    };
    await addOne<User>('users', newStudentUser);

    // Auto register parent login account if parent info exists
    if (student.parentName) {
      const parentEmail = student.parentEmail || `${student.parentName.toLowerCase().replace(/\s+/g, '.')}@gmail.com`;
      const parentPhone = student.parentPhone || '+1 (555) 011-0000';

      const newParentUser: Omit<User, 'id'> = {
        email: parentEmail,
        phone: parentPhone,
        name: student.parentName,
        role: 'parent',
        accountStatus: 'active',
        parentId,
        studentId: newStudent.id,
        profilePhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250'
      };
      await addOne<User>('users', newParentUser);

      const newParentObj: Omit<Parent, 'id'> = {
        userId: parentUserId,
        name: student.parentName,
        phone: parentPhone,
        email: parentEmail,
        studentId: newStudent.id,
        studentName: student.name,
        studentRegisterNo: student.registerNumber
      };
      await addOne<Parent>('parents', newParentObj);
    }

    return newStudent;
  },

  updateStudent: async (id: string, updates: Partial<Student>): Promise<Student> => {
    await updateOne('students', id, updates as Record<string, any>);
    const updated = await getById<Student>('students', id);
    return updated as Student;
  },

  deleteStudent: async (id: string): Promise<boolean> => {
    await deleteOne('students', id);
    return true;
  },

  // Parents
  getParents: async (): Promise<Parent[]> => getAll<Parent>('parents'),

  addParent: async (parent: Omit<Parent, 'id' | 'userId'>): Promise<Parent> => {
    const parentUserId = `usr_prt_${Date.now()}`;
    const newParent = await addOne<Parent>('parents', { ...parent, userId: parentUserId } as Omit<Parent, 'id'>);

    const newParentUser: Omit<User, 'id'> = {
      email: parent.email,
      phone: parent.phone,
      name: parent.name,
      role: 'parent',
      accountStatus: 'active',
      parentId: newParent.id,
      studentId: parent.studentId,
      profilePhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250'
    };
    await addOne<User>('users', newParentUser);

    return newParent;
  },

  deleteParent: async (id: string): Promise<boolean> => {
    await deleteOne('parents', id);
    return true;
  },

  // Wardens
  getWardens: async (): Promise<Warden[]> => getAll<Warden>('wardens'),

  addWarden: async (warden: Omit<Warden, 'id' | 'userId'>): Promise<Warden> => {
    const wardenUserId = `usr_wdn_${Date.now()}`;
    const newWarden = await addOne<Warden>('wardens', { ...warden, userId: wardenUserId } as Omit<Warden, 'id'>);

    const newWardenUser: Omit<User, 'id'> = {
      email: warden.email,
      phone: warden.phone || '+1 (555) 014-0000',
      name: warden.name,
      role: 'warden',
      accountStatus: 'active',
      wardenBlockId: warden.assignedBlockId,
      profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
    };
    await addOne<User>('users', newWardenUser);

    return newWarden;
  },

  deleteWarden: async (id: string): Promise<boolean> => {
    await deleteOne('wardens', id);
    return true;
  },

  // Blocks & Rooms
  getBlocks: async (): Promise<HostelBlock[]> => getAll<HostelBlock>('blocks'),
  getRooms: async (): Promise<Room[]> => getAll<Room>('rooms'),

  // Attendance & QR Scanning
  getAttendance: async (): Promise<AttendanceRecord[]> => getAll<AttendanceRecord>('attendance'),

  scanQrCode: async (
    qrCode: string,
    wardenId: string,
    wardenName: string,
    method: 'qr_scan' | 'manual' = 'qr_scan'
  ): Promise<{ success: boolean; message: string; record?: AttendanceRecord; student?: Student }> => {
    const students = await getAll<Student>('students');
    const student = students.find(s => s.qrCode === qrCode || s.id === qrCode || s.registerNumber === qrCode);

    if (!student) {
      return { success: false, message: 'Invalid QR Code or Student Not Registered.' };
    }

    const attendanceList = await getAll<AttendanceRecord>('attendance');
    const todayStr = new Date().toISOString().slice(0, 10);
    const existing = attendanceList.find(a => a.studentId === student.id && a.date === todayStr);

    if (existing) {
      return {
        success: false,
        message: `Attendance already marked today for ${student.name} at ${existing.time}`,
        record: existing,
        student
      };
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newRecordData: Omit<AttendanceRecord, 'id'> = {
      studentId: student.id,
      studentName: student.name,
      registerNumber: student.registerNumber,
      blockId: student.hostelBlockId,
      blockName: student.hostelBlockName,
      roomNumber: student.roomNumber,
      date: todayStr,
      time: timeStr,
      timestamp: Date.now(),
      markedByWardenId: wardenId,
      markedByWardenName: wardenName,
      status: 'present',
      method,
      location: `${student.hostelBlockName} Entry Gate`
    };

    const newRecord = await addOne<AttendanceRecord>('attendance', newRecordData);
    await updateOne('students', student.id, { isInsideHostel: true });

    return {
      success: true,
      message: `Attendance marked successfully for ${student.name}!`,
      record: newRecord,
      student
    };
  },

  markAttendance: async (
    studentId: string,
    status: 'present' | 'absent' | 'late' = 'present',
    method: 'qr_scan' | 'manual' = 'manual',
    wardenName: string = 'Warden'
  ): Promise<AttendanceRecord> => {
    const student = await getById<Student>('students', studentId);
    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newRecordData: Omit<AttendanceRecord, 'id'> = {
      studentId: student ? student.id : studentId,
      studentName: student ? student.name : 'Resident Student',
      registerNumber: student ? student.registerNumber : 'REG-000',
      blockId: student ? student.hostelBlockId : '',
      blockName: student ? student.hostelBlockName : '',
      roomNumber: student ? student.roomNumber : '',
      date: todayStr,
      time: timeStr,
      timestamp: Date.now(),
      markedByWardenId: '',
      markedByWardenName: wardenName,
      status,
      method,
      location: student ? `${student.hostelBlockName} Gate` : 'Main Block Gate'
    };

    return addOne<AttendanceRecord>('attendance', newRecordData);
  },

  // Food Menu & Ratings
  getFoodMenu: async (): Promise<FoodMenuItem[]> => getAll<FoodMenuItem>('foodMenu'),

  updateFoodMenu: async (id: string, updates: Partial<FoodMenuItem>): Promise<FoodMenuItem> => {
    await updateOne('foodMenu', id, updates as Record<string, any>);
    const updated = await getById<FoodMenuItem>('foodMenu', id);
    return updated as FoodMenuItem;
  },

  getFoodFeedback: async (): Promise<FoodFeedback[]> => getAll<FoodFeedback>('foodFeedback'),

  addFoodFeedback: async (feedback: Omit<FoodFeedback, 'id' | 'timestamp' | 'date'>): Promise<FoodFeedback> => {
    const newFeedbackData = {
      ...feedback,
      timestamp: Date.now(),
      date: new Date().toISOString().slice(0, 10)
    };
    return addOne<FoodFeedback>('foodFeedback', newFeedbackData);
  },

  // Complaints
  getComplaints: async (): Promise<Complaint[]> => getAll<Complaint>('complaints'),

  createComplaint: async (complaint: Omit<Complaint, 'id' | 'ticketNo' | 'status' | 'createdAt' | 'updatedAt'>): Promise<Complaint> => {
    const newComplaintData = {
      ...complaint,
      ticketNo: `TKT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      status: 'pending' as const,
      createdAt: new Date().toLocaleString(),
      updatedAt: new Date().toLocaleString()
    };
    return addOne<Complaint>('complaints', newComplaintData);
  },

  updateComplaint: async (id: string, updates: Partial<Complaint>): Promise<Complaint> => {
    await updateOne('complaints', id, { ...updates, updatedAt: new Date().toLocaleString() });
    const updated = await getById<Complaint>('complaints', id);
    return updated as Complaint;
  },

  // Home Pass Workflow
  getHomePasses: async (): Promise<HomePass[]> => getAll<HomePass>('homePasses'),

  createHomePass: async (passData: Omit<HomePass, 'id' | 'passNo' | 'parentStatus' | 'wardenStatus' | 'currentStage' | 'createdAt'>): Promise<HomePass> => {
    const newPassData = {
      ...passData,
      passNo: `PASS-${Math.floor(1000 + Math.random() * 9000)}`,
      parentStatus: 'pending' as const,
      wardenStatus: 'pending' as const,
      currentStage: 'parent_review' as const,
      createdAt: new Date().toLocaleString()
    };
    return addOne<HomePass>('homePasses', newPassData);
  },

  updateHomePass: async (id: string, updates: Partial<HomePass> & { action?: 'mark_departed' | 'mark_returned' }): Promise<HomePass> => {
    const pass = await getById<HomePass>('homePasses', id);
    if (!pass) throw new Error('Home pass not found');

    const updatedPass: HomePass = { ...pass, ...updates };

    if (updates.parentStatus === 'approved' && pass.currentStage === 'parent_review') {
      updatedPass.currentStage = 'warden_review';
      updatedPass.parentApprovedAt = new Date().toLocaleString();
    } else if (updates.parentStatus === 'rejected') {
      updatedPass.currentStage = 'rejected';
    }

    if (updates.wardenStatus === 'approved' && pass.currentStage === 'warden_review') {
      updatedPass.currentStage = 'approved';
      updatedPass.wardenApprovedAt = new Date().toLocaleString();
    } else if (updates.wardenStatus === 'rejected') {
      updatedPass.currentStage = 'rejected';
    }

    if (updates.action === 'mark_departed') {
      updatedPass.currentStage = 'departed';
      updatedPass.departureTime = new Date().toLocaleString();
      await updateOne('students', pass.studentId, { isInsideHostel: false });
    } else if (updates.action === 'mark_returned') {
      updatedPass.currentStage = 'returned';
      updatedPass.actualReturnTime = new Date().toLocaleString();
      await updateOne('students', pass.studentId, { isInsideHostel: true });
    }

    const { id: _omit, ...updateFields } = updatedPass;
    await updateOne('homePasses', id, updateFields as Record<string, any>);
    return updatedPass;
  },

  // Inventory & Maintenance
  getInventory: async (): Promise<InventoryItem[]> => getAll<InventoryItem>('inventory'),

  addInventoryItem: async (item: Omit<InventoryItem, 'id'>): Promise<InventoryItem> => addOne<InventoryItem>('inventory', item),

  getMaintenance: async (): Promise<MaintenanceRequest[]> => getAll<MaintenanceRequest>('maintenance'),

  addMaintenanceRequest: async (req: Omit<MaintenanceRequest, 'id' | 'status' | 'reportedAt'>): Promise<MaintenanceRequest> => {
    const newItemData = {
      ...req,
      status: 'reported' as const,
      reportedAt: new Date().toLocaleString()
    };
    return addOne<MaintenanceRequest>('maintenance', newItemData);
  },

  updateMaintenanceRequest: async (id: string, updates: Partial<MaintenanceRequest>): Promise<MaintenanceRequest> => {
    await updateOne('maintenance', id, updates as Record<string, any>);
    const updated = await getById<MaintenanceRequest>('maintenance', id);
    return updated as MaintenanceRequest;
  },

  // Announcements
  getAnnouncements: async (): Promise<Announcement[]> => getAll<Announcement>('announcements'),

  createAnnouncement: async (anc: Omit<Announcement, 'id' | 'createdAt'>): Promise<Announcement> => {
    const newItemData = {
      ...anc,
      createdAt: new Date().toLocaleString()
    };
    return addOne<Announcement>('announcements', newItemData);
  },

  // Notifications
  getNotifications: async (): Promise<AppNotification[]> => getAll<AppNotification>('notifications'),

  markNotificationAsRead: async (id: string): Promise<void> => {
    await updateOne('notifications', id, { isRead: true });
  },

  markNotificationsRead: async (): Promise<void> => {
    const notifications = await getAll<AppNotification>('notifications');
    await Promise.all(notifications.map(n => updateOne('notifications', n.id, { isRead: true })));
  },

  // Lost & Found
  getLostItems: async (): Promise<LostItem[]> => getAll<LostItem>('lostItems'),

  addLostItem: async (item: Omit<LostItem, 'id' | 'dateReported' | 'status'>): Promise<LostItem> => {
    const newItemData = {
      ...item,
      dateReported: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: 'reported' as const
    };
    return addOne<LostItem>('lostItems', newItemData);
  },

  submitLostItemClaim: async (
    id: string,
    claim: {
      claimedByStudentId: string;
      claimedByStudentName: string;
      claimedByRegisterNo: string;
      claimedByPhone: string;
      proofPhoto: string;
      proofDescription: string;
    }
  ): Promise<LostItem> => {
    const updates = {
      ...claim,
      status: 'claim_submitted' as const,
      claimDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    };
    await updateOne('lostItems', id, updates);
    const updated = await getById<LostItem>('lostItems', id);
    if (!updated) throw new Error('Lost item not found');
    return updated;
  },

  verifyLostItemHandover: async (
    id: string,
    verification: {
      wardenRemark?: string;
      handedOverByWardenName: string;
    }
  ): Promise<LostItem> => {
    const updates = {
      ...verification,
      status: 'handed_over' as const,
      handedOverDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
    };
    await updateOne('lostItems', id, updates);
    const updated = await getById<LostItem>('lostItems', id);
    if (!updated) throw new Error('Lost item not found');
    return updated;
  },

  deleteLostItem: async (id: string): Promise<boolean> => {
    await deleteOne('lostItems', id);
    return true;
  },

  // AI Assistant Proxy (still goes through the Express backend, since it needs the server-side Gemini API key)
  askAiAssistant: async (prompt: string, context?: any): Promise<string> => {
    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, context })
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.reply) return data.reply;
      }
    } catch {
      // fall through to offline fallback below
    }

    const p = prompt.toLowerCase();
    if (p.includes('leave') || p.includes('pass')) {
      return 'Home passes require digital approval from your parent first, followed by final sign-off from your assigned Block Warden. Once approved, your QR status will update for departure at the main gate.';
    }
    if (p.includes('curfew') || p.includes('time')) {
      return 'Standard hostel curfew is 09:30 PM daily. Emergency extensions must be requested via Warden approval.';
    }
    if (p.includes('food') || p.includes('menu')) {
      return 'The mess food menu rotates weekly and is curated by the Food Committee. You can rate daily meals in the Food Menu tab!';
    }
    return 'Hostel System AI: I am ready to assist you with attendance tracking, room allocations, leave applications, or maintenance ticket resolutions.';
  }
};
