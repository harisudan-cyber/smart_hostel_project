/**
 * Full-Stack Hostel Management System - Types & Interfaces
 */

export type UserRole = 'admin' | 'warden' | 'student' | 'parent';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone: string;
  profilePhoto?: string;
  accountStatus: 'active' | 'inactive';
  studentId?: string;
  parentId?: string;
  wardenBlockId?: string;
}

export interface Student {
  id: string;
  userId: string;
  name: string;
  registerNumber: string;
  department: string;
  year: string;
  phone: string;
  email: string;
  parentId: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  emergencyContact: string;
  bloodGroup: string;
  hostelBlockId: string;
  hostelBlockName: string;
  roomNumber: string;
  bedNumber: string;
  profilePhoto: string;
  admissionDate: string;
  accountStatus: 'active' | 'inactive';
  qrCode: string;
  isInsideHostel: boolean;
}

export interface Parent {
  id: string;
  userId: string;
  name: string;
  phone: string;
  email: string;
  studentId: string;
  studentName: string;
  studentRegisterNo: string;
}

export interface Warden {
  id: string;
  userId: string;
  name: string;
  phone: string;
  email: string;
  assignedBlockId: string;
  assignedBlockName: string;
}

export interface Bed {
  bedNumber: string;
  studentId?: string;
  studentName?: string;
  isOccupied: boolean;
}

export interface Room {
  id: string;
  blockId: string;
  blockName: string;
  roomNumber: string;
  floorNumber: number;
  capacity: number;
  occupiedCount: number;
  beds: Bed[];
}

export interface HostelBlock {
  id: string;
  name: string;
  gender: 'Boys' | 'Girls';
  totalFloors: number;
  totalRooms: number;
  totalCapacity: number;
  occupiedCount: number;
  wardenId: string;
  wardenName: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  registerNumber: string;
  blockId: string;
  blockName: string;
  roomNumber: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM AM/PM
  timestamp: number;
  markedByWardenId: string;
  markedByWardenName: string;
  status: 'present' | 'absent' | 'late';
  method: 'qr_scan' | 'manual';
  location: string;
}

export interface FoodMenuItem {
  id: string;
  dayOfWeek: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  date?: string;
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
}

export interface FoodFeedback {
  id: string;
  studentId: string;
  studentName: string;
  rating: number; // 1 to 5
  comment: string;
  mealType: 'breakfast' | 'lunch' | 'snacks' | 'dinner';
  date: string;
  timestamp: number;
}

export type ComplaintCategory =
  | 'food'
  | 'room'
  | 'electricity'
  | 'water'
  | 'internet'
  | 'cleaning'
  | 'maintenance'
  | 'security'
  | 'warden'
  | 'other';

export type ComplaintStatus = 'pending' | 'in_progress' | 'resolved' | 'rejected';
export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent';

export interface Complaint {
  id: string;
  ticketNo: string;
  studentId: string;
  studentName: string;
  roomNumber: string;
  blockName: string;
  category: ComplaintCategory;
  description: string;
  priority: PriorityLevel;
  status: ComplaintStatus;
  response?: string;
  createdAt: string;
  updatedAt: string;
}

export type LeaveType = 'home_pass' | 'weekend_leave' | 'emergency_leave' | 'medical_leave' | 'other';
export type PassStage =
  | 'parent_review'
  | 'warden_review'
  | 'approved'
  | 'rejected'
  | 'departed'
  | 'returned';

export interface HomePass {
  id: string;
  passNo: string;
  studentId: string;
  studentName: string;
  registerNumber: string;
  roomNumber: string;
  blockName: string;
  parentPhone: string;
  parentEmail: string;
  reason: string;
  destination: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  parentStatus: 'pending' | 'approved' | 'rejected';
  parentApprovedAt?: string;
  parentRemark?: string;
  wardenStatus: 'pending' | 'approved' | 'rejected';
  wardenApprovedAt?: string;
  wardenRemark?: string;
  currentStage: PassStage;
  departureTime?: string;
  actualReturnTime?: string;
  createdAt: string;
}

export type AudienceType = 'all' | 'students' | 'parents' | 'wardens' | 'block';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  targetAudience: AudienceType;
  targetBlockId?: string;
  priority: 'info' | 'warning' | 'urgent';
  authorName: string;
  createdAt: string;
  isPinned?: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'beds' | 'tables' | 'chairs' | 'fans' | 'lights' | 'mattresses' | 'cupboards' | 'electronics' | 'other';
  totalQuantity: number;
  availableQuantity: number;
  damagedQuantity: number;
  underRepairQuantity: number;
  blockId?: string;
  blockName?: string;
}

export interface MaintenanceRequest {
  id: string;
  category: 'electrical' | 'plumbing' | 'furniture' | 'internet' | 'cleaning' | 'room';
  roomNumber: string;
  blockName: string;
  description: string;
  reportedBy: string;
  status: 'reported' | 'assigned' | 'in_progress' | 'completed';
  assignedStaff?: string;
  reportedAt: string;
}

export interface AppNotification {
  id: string;
  userId?: string;
  roleTarget?: UserRole | 'all';
  title: string;
  message: string;
  type: 'home_pass' | 'attendance' | 'complaint' | 'food' | 'announcement' | 'alert' | 'lost_found';
  isRead: boolean;
  createdAt: string;
  linkTab?: string;
}

export type LostItemCategory = 'electronics' | 'keys' | 'documents' | 'clothing' | 'wallet' | 'books' | 'accessories' | 'other';
export type LostItemStatus = 'reported' | 'claim_submitted' | 'verified' | 'handed_over' | 'resolved';

export interface LostItem {
  id: string;
  itemTitle: string;
  category: LostItemCategory;
  description: string;
  locationFoundOrLost: string;
  itemType: 'found' | 'lost';
  itemPhoto: string;
  reportedBy: string;
  reporterRole: UserRole;
  reporterId: string;
  reporterContact: string;
  dateReported: string;
  blockName?: string;
  status: LostItemStatus;
  
  // Claim & Handover proof details
  claimedByStudentId?: string;
  claimedByStudentName?: string;
  claimedByRegisterNo?: string;
  claimedByPhone?: string;
  proofPhoto?: string;
  proofDescription?: string;
  claimDate?: string;
  wardenRemark?: string;
  handedOverDate?: string;
  handedOverByWardenName?: string;
}

export type NotificationItem = AppNotification;

export interface SystemStats {
  totalStudents: number;
  totalParents: number;
  totalWardens: number;
  totalBlocks: number;
  totalRooms: number;
  occupiedRooms: number;
  availableRooms: number;
  studentsInside: number;
  studentsOutside: number;
  todayAttendancePercent: number;
  pendingComplaints: number;
  pendingHomePasses: number;
}
