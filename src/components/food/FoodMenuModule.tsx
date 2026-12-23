import React, { useState } from 'react';
import { FoodMenuItem, FoodFeedback, UserRole } from '../../types';
import { UtensilsCrossed, Star, MessageSquare, Edit2, Check, Sparkles, Send } from 'lucide-react';

interface FoodMenuModuleProps {
  foodMenu: FoodMenuItem[];
  foodFeedback: FoodFeedback[];
  role: UserRole;
  currentStudentName?: string;
  currentStudentId?: string;
  onUpdateMenu: (id: string, updates: Partial<FoodMenuItem>) => Promise<void>;
  onAddFeedback: (feedback: Omit<FoodFeedback, 'id' | 'timestamp' | 'date'>) => Promise<void>;
}

export const FoodMenuModule: React.FC<FoodMenuModuleProps> = ({
  foodMenu,
  foodFeedback,
  role,
  currentStudentName = 'Alex Rivera',
  currentStudentId = 'std_101',
  onUpdateMenu,
  onAddFeedback
}) => {
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [rating, setRating] = useState<number>(5);
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'snacks' | 'dinner'>('lunch');
  const [comment, setComment] = useState('');
  const [editingMenuId, setEditingMenuId] = useState<string | null>(null);
  const [editFields, setEditFields] = useState<Partial<FoodMenuItem>>({});

  const activeMenuItem = foodMenu.find(m => m.dayOfWeek === selectedDay) || foodMenu[0];

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    await onAddFeedback({
      studentId: currentStudentId,
      studentName: currentStudentName,
      rating,
      comment,
      mealType
    });

    setComment('');
  };

  const handleSaveMenuEdit = async (id: string) => {
    await onUpdateMenu(id, editFields);
    setEditingMenuId(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Header */}
      <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-serif italic font-medium dark:text-white text-slate-900 flex items-center gap-2">
              Hostel Mess Food Menu & Rating System
            </h2>
            <p className="text-xs dark:text-[#8E9299] text-slate-500 mt-1">
              Weekly rotating menu schedule, meal ratings, and resident food feedback
            </p>
          </div>
        </div>
      </div>

      {/* Day Selector Bar */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => {
          const isActive = day === selectedDay;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border shrink-0 ${
                isActive
                  ? 'bg-[#C5A059] text-slate-950 border-[#C5A059] shadow-md'
                  : 'dark:bg-[#16191E] bg-white dark:text-slate-300 text-slate-700 dark:border-[#2A2D35] border-slate-200 hover:border-[#C5A059]'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Active Day Menu Card */}
      {activeMenuItem && (
        <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b dark:border-[#2A2D35] border-slate-100 pb-4">
            <div>
              <h3 className="font-extrabold text-lg dark:text-white text-slate-900">
                {activeMenuItem.dayOfWeek} Mess Menu Schedule
              </h3>
              <p className="text-xs dark:text-[#8E9299] text-slate-500">Nutritional meal rotation curated by Mess Committee</p>
            </div>

            {(role === 'admin' || role === 'warden') && (
              <button
                onClick={() => {
                  if (editingMenuId === activeMenuItem.id) {
                    handleSaveMenuEdit(activeMenuItem.id);
                  } else {
                    setEditingMenuId(activeMenuItem.id);
                    setEditFields(activeMenuItem);
                  }
                }}
                className="px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
              >
                {editingMenuId === activeMenuItem.id ? (
                  <>
                    <Check className="w-4 h-4" /> Save Edits
                  </>
                ) : (
                  <>
                    <Edit2 className="w-4 h-4" /> Edit {activeMenuItem.dayOfWeek} Menu
                  </>
                )}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Breakfast */}
            <div className="p-4 rounded-2xl dark:bg-[#0F1115] bg-amber-50/60 border dark:border-[#2A2D35] border-amber-200/80 space-y-2">
              <span className="font-bold text-xs text-[#C5A059] uppercase tracking-wider block">
                Breakfast (07:30 AM - 09:00 AM)
              </span>
              {editingMenuId === activeMenuItem.id ? (
                <textarea
                  value={editFields.breakfast || ''}
                  onChange={e => setEditFields({ ...editFields, breakfast: e.target.value })}
                  className="w-full text-xs p-2 rounded-lg border dark:bg-[#16191E] dark:border-[#2A2D35] dark:text-white text-slate-900"
                  rows={3}
                />
              ) : (
                <p className="text-xs dark:text-slate-200 text-slate-700 font-medium leading-relaxed">
                  {activeMenuItem.breakfast}
                </p>
              )}
            </div>

            {/* Lunch */}
            <div className="p-4 rounded-2xl dark:bg-[#0F1115] bg-indigo-50/60 border dark:border-[#2A2D35] border-indigo-200/80 space-y-2">
              <span className="font-bold text-xs text-[#C5A059] uppercase tracking-wider block">
                Lunch (12:30 PM - 02:00 PM)
              </span>
              {editingMenuId === activeMenuItem.id ? (
                <textarea
                  value={editFields.lunch || ''}
                  onChange={e => setEditFields({ ...editFields, lunch: e.target.value })}
                  className="w-full text-xs p-2 rounded-lg border dark:bg-[#16191E] dark:border-[#2A2D35] dark:text-white text-slate-900"
                  rows={3}
                />
              ) : (
                <p className="text-xs dark:text-slate-200 text-slate-700 font-medium leading-relaxed">
                  {activeMenuItem.lunch}
                </p>
              )}
            </div>

            {/* Snacks */}
            <div className="p-4 rounded-2xl dark:bg-[#0F1115] bg-teal-50/60 border dark:border-[#2A2D35] border-teal-200/80 space-y-2">
              <span className="font-bold text-xs text-[#C5A059] uppercase tracking-wider block">
                Evening Snacks (05:00 PM - 06:00 PM)
              </span>
              {editingMenuId === activeMenuItem.id ? (
                <textarea
                  value={editFields.snacks || ''}
                  onChange={e => setEditFields({ ...editFields, snacks: e.target.value })}
                  className="w-full text-xs p-2 rounded-lg border dark:bg-[#16191E] dark:border-[#2A2D35] dark:text-white text-slate-900"
                  rows={3}
                />
              ) : (
                <p className="text-xs dark:text-slate-200 text-slate-700 font-medium leading-relaxed">
                  {activeMenuItem.snacks}
                </p>
              )}
            </div>

            {/* Dinner */}
            <div className="p-4 rounded-2xl dark:bg-[#0F1115] bg-purple-50/60 border dark:border-[#2A2D35] border-purple-200/80 space-y-2">
              <span className="font-bold text-xs text-[#C5A059] uppercase tracking-wider block">
                Dinner (07:30 PM - 09:00 PM)
              </span>
              {editingMenuId === activeMenuItem.id ? (
                <textarea
                  value={editFields.dinner || ''}
                  onChange={e => setEditFields({ ...editFields, dinner: e.target.value })}
                  className="w-full text-xs p-2 rounded-lg border dark:bg-[#16191E] dark:border-[#2A2D35] dark:text-white text-slate-900"
                  rows={3}
                />
              ) : (
                <p className="text-xs dark:text-slate-200 text-slate-700 font-medium leading-relaxed">
                  {activeMenuItem.dinner}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Student Rating Form & Recent Feedbacks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submit Rating */}
        {role === 'student' && (
          <form
            onSubmit={handleSubmitFeedback}
            className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm space-y-4"
          >
            <h3 className="font-bold text-sm dark:text-white text-slate-900 flex items-center gap-2">
              <Star className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" />
              Submit Meal Rating & Feedback
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold dark:text-slate-300 text-slate-700 mb-1">Meal</label>
                <select
                  value={mealType}
                  onChange={e => setMealType(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="snacks">Snacks</option>
                  <option value="dinner">Dinner</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold dark:text-slate-300 text-slate-700 mb-1">Star Rating (1 to 5)</label>
                <div className="flex items-center gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setRating(s)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          s <= rating ? 'text-[#C5A059] fill-[#C5A059]' : 'text-slate-300 dark:text-slate-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block font-semibold dark:text-slate-300 text-slate-700 mb-1 text-xs">Feedback Comment</label>
              <textarea
                required
                rows={2}
                value={comment}
                onChange={e => setComment(e.target.value)}
                placeholder="How was the food quality, taste, or hygiene today?"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border dark:bg-[#0F1115] bg-slate-50 dark:border-[#2A2D35] border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#b08e4c] text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" /> Submit Food Feedback
            </button>
          </form>
        )}

        {/* Feedback Reviews Feed */}
        <div className="p-6 rounded-3xl border dark:bg-[#16191E] bg-white dark:border-[#2A2D35] border-slate-200 shadow-sm space-y-4 lg:col-span-1">
          <h3 className="font-bold text-sm dark:text-white text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#C5A059]" />
            Recent Food Ratings & Feedback
          </h3>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {foodFeedback.map(fb => (
              <div
                key={fb.id}
                className="p-3.5 rounded-2xl dark:bg-[#0F1115] bg-slate-50 border dark:border-[#2A2D35] border-slate-200 text-xs space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold dark:text-white text-slate-900">{fb.studentName}</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star
                        key={s}
                        className={`w-3 h-3 ${s <= fb.rating ? 'text-[#C5A059] fill-[#C5A059]' : 'text-slate-300 dark:text-slate-700'}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="dark:text-slate-300 text-slate-600">{fb.comment}</p>
                <div className="text-[10px] text-slate-400 capitalize pt-1 flex items-center justify-between">
                  <span>Meal: {fb.mealType}</span>
                  <span>{fb.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
