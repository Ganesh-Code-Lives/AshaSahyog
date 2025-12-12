import { ArrowLeft, Plus, Search, Clock, Calendar, MoreVertical, Check } from 'lucide-react';

interface RemindersProps {
  onBack: () => void;
}

export function Reminders({ onBack }: RemindersProps) {
  return (
    <div className="bg-[#FAF7FF] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b-2 border-[#E9D5FF] p-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
            <ArrowLeft className="w-6 h-6 text-[#111111]" />
          </button>
          <h1 className="text-[#111111]">Reminders</h1>
          <button className="w-10 h-10 flex items-center justify-center">
            <Plus className="w-6 h-6 text-[#111111]" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
          <input
            type="text"
            placeholder="Search reminders..."
            className="w-full pl-10 pr-4 py-3 border-2 border-[#E9D5FF] rounded-xl bg-white text-[#111111] placeholder:text-[#6B7280] focus:outline-none focus:border-[#A78BFA]"
          />
        </div>
      </div>

      {/* Reminders List */}
      <div className="p-4 space-y-3">
        {/* Reminder 1 - Doctor's Appointment (Light Purple) */}
        <div className="bg-[#F3E8FF] border-2 border-[#E9D5FF] rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 border-2 border-[#7C3AED] rounded-full flex-shrink-0 mt-1"></div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-[#111111]">Doctor's Appointment</h3>
                  <p className="text-[#6B7280]">Dr. Mehta - Cardiology</p>
                </div>
                <span className="text-xs px-2 py-1 bg-[#DDD6FE] text-[#7C3AED] rounded">Today</span>
              </div>
              <div className="flex items-center gap-2 text-[#6B7280]">
                <Clock className="w-4 h-4" />
                <span>2:00 PM</span>
              </div>
            </div>
            <button className="flex-shrink-0">
              <MoreVertical className="w-5 h-5 text-[#6B7280]" />
            </button>
          </div>
        </div>

        {/* Reminder 2 - Medication (Light Green) */}
        <div className="bg-[#D1FAE5] border-2 border-[#A7F3D0] rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 border-2 border-[#7C3AED] rounded-full flex-shrink-0 mt-1"></div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-[#111111]">Medication Reminder</h3>
                  <p className="text-[#6B7280]">Take Paracetamol (500mg)</p>
                </div>
                <span className="text-xs px-2 py-1 bg-[#6EE7B7] text-[#065F46] rounded">Daily</span>
              </div>
              <div className="flex items-center gap-2 text-[#6B7280]">
                <Clock className="w-4 h-4" />
                <span>8:00 AM, 8:00 PM</span>
              </div>
            </div>
            <button className="flex-shrink-0">
              <MoreVertical className="w-5 h-5 text-[#6B7280]" />
            </button>
          </div>
        </div>

        {/* Reminder 3 - Renew Certificate (Light Pink) */}
        <div className="bg-[#FCE7F3] border-2 border-[#FBCFE8] rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 border-2 border-[#7C3AED] rounded-full flex-shrink-0 mt-1"></div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-[#111111]">Renew Disability Certificate</h3>
                  <p className="text-[#6B7280]">Visit local government office</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#6B7280]">
                <Calendar className="w-4 h-4" />
                <span>25 July 2024</span>
              </div>
            </div>
            <button className="flex-shrink-0">
              <MoreVertical className="w-5 h-5 text-[#6B7280]" />
            </button>
          </div>
        </div>

        {/* Reminder 4 - Completed */}
        <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-4 opacity-60">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-[#7C3AED] border-2 border-[#7C3AED] rounded-full flex-shrink-0 mt-1 flex items-center justify-center">
              <Check className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-[#6B7280] line-through">Physiotherapy Session</h3>
                  <p className="text-[#9CA3AF]">Home visit session</p>
                </div>
                <span className="text-xs px-2 py-1 bg-[#E5E7EB] text-[#6B7280] rounded">Completed</span>
              </div>
              <div className="flex items-center gap-2 text-[#9CA3AF]">
                <Calendar className="w-4 h-4" />
                <span>18 July 2024</span>
              </div>
            </div>
            <button className="flex-shrink-0">
              <MoreVertical className="w-5 h-5 text-[#9CA3AF]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}