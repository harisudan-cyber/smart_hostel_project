import React, { useState } from 'react';
import { HostelBlock, Room, Student } from '../../types';
import { Building2, BedDouble, User, Layers, ArrowRightLeft, ShieldCheck, Plus } from 'lucide-react';

interface HostelRoomManagementProps {
  blocks: HostelBlock[];
  rooms: Room[];
  students: Student[];
  onUpdateStudentRoom?: (studentId: string, newRoom: string, newBlockId: string) => Promise<void>;
}

export const HostelRoomManagement: React.FC<HostelRoomManagementProps> = ({
  blocks,
  rooms,
  students,
  onUpdateStudentRoom
}) => {
  const [selectedBlockId, setSelectedBlockId] = useState<string>('blk_alpha');
  const [selectedFloor, setSelectedFloor] = useState<number>(1);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [transferData, setTransferData] = useState({
    studentId: '',
    targetRoomNumber: 'A-102',
    targetBlockId: 'blk_alpha'
  });

  const activeBlock = blocks.find(b => b.id === selectedBlockId) || blocks[0];
  const blockRooms = rooms.filter(r => r.blockId === selectedBlockId);

  const handleExecuteTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferData.studentId || !onUpdateStudentRoom) return;
    await onUpdateStudentRoom(transferData.studentId, transferData.targetRoomNumber, transferData.targetBlockId);
    setIsTransferModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Hostel Blocks, Rooms & Bed Allocation Engine
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Interactive room grid, floor hierarchy, bed occupancies, and student room transfer management
          </p>
        </div>

        <button
          onClick={() => setIsTransferModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all shrink-0"
        >
          <ArrowRightLeft className="w-4 h-4" /> Room Transfer Request
        </button>
      </div>

      {/* Block Selector Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {blocks.map(blk => {
          const isActive = blk.id === selectedBlockId;
          return (
            <button
              key={blk.id}
              onClick={() => setSelectedBlockId(blk.id)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs font-bold transition-all border shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>{blk.name}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {blk.occupiedCount}/{blk.totalCapacity} Beds
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Block Summary */}
      <div className="p-5 rounded-2xl bg-indigo-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-white/10 text-indigo-200">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-base">{activeBlock.name}</h3>
            <p className="text-xs text-indigo-200">
              Warden: {activeBlock.wardenName} • {activeBlock.totalFloors} Floors • {activeBlock.totalRooms} Total Rooms
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="bg-white/10 px-3 py-1.5 rounded-xl">
            Occupied: <strong className="text-emerald-300">{activeBlock.occupiedCount}</strong>
          </div>
          <div className="bg-white/10 px-3 py-1.5 rounded-xl">
            Available Beds: <strong className="text-indigo-200">{activeBlock.totalCapacity - activeBlock.occupiedCount}</strong>
          </div>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-500" />
            Floor Rooms Matrix
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {blockRooms.map(room => (
            <div
              key={room.id}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold text-xs">
                    {room.roomNumber}
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    Floor {room.floorNumber}
                  </span>
                </div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {room.occupiedCount} / {room.capacity} Beds
                </span>
              </div>

              {/* Beds List */}
              <div className="space-y-2">
                {room.beds.map((bed, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-xl border text-xs flex items-center justify-between ${
                      bed.isOccupied
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/60 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <BedDouble className={`w-4 h-4 ${bed.isOccupied ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`} />
                      <span className="font-semibold">{bed.bedNumber}</span>
                    </div>

                    {bed.isOccupied ? (
                      <span className="font-bold flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {bed.studentName}
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-400">Vacant Bed</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Room Transfer Modal */}
      {isTransferModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm">Execute Room Transfer</h3>
              <button onClick={() => setIsTransferModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleExecuteTransfer} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Resident Student</label>
                <select
                  value={transferData.studentId}
                  onChange={e => setTransferData({ ...transferData, studentId: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="">-- Choose Student --</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.registerNumber}) - Currently Room {s.roomNumber}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Destination Block</label>
                <select
                  value={transferData.targetBlockId}
                  onChange={e => setTransferData({ ...transferData, targetBlockId: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  {blocks.map(b => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">New Room Number</label>
                <input
                  type="text"
                  required
                  value={transferData.targetRoomNumber}
                  onChange={e => setTransferData({ ...transferData, targetRoomNumber: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  placeholder="e.g. A-102"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsTransferModalOpen(false)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!transferData.studentId}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl disabled:opacity-50"
                >
                  Confirm Transfer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
