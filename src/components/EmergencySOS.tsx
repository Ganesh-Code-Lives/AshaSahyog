import { ArrowLeft, Settings, Phone, Edit, UserPlus, Volume2 } from 'lucide-react';

interface EmergencySOSProps {
  onBack: () => void;
}

export function EmergencySOS({ onBack }: EmergencySOSProps) {
  return (
    <div className="bg-[#FAF7FF] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b-2 border-[#E9D5FF] p-4 flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
          <ArrowLeft className="w-6 h-6 text-[#111111]" />
        </button>
        <h1 className="text-[#111111]">Emergency SOS</h1>
        <button className="w-10 h-10 flex items-center justify-center">
          <Volume2 className="w-6 h-6 text-[#6B7280]" />
        </button>
      </div>

      <div className="p-4 space-y-6">
        {/* SOS Button */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-3xl p-8 flex flex-col items-center">
          <div className="relative w-64 h-64 flex items-center justify-center mb-4">
            {/* Concentric circles */}
            <div className="absolute inset-0 rounded-full bg-[#FEE2E2] opacity-40"></div>
            <div className="absolute inset-8 rounded-full bg-[#FECACA] opacity-60"></div>
            <div className="absolute inset-16 rounded-full bg-[#FCA5A5] opacity-80"></div>
            
            {/* Main SOS button */}
            <button className="relative w-32 h-32 bg-[#DC2626] border-4 border-[#B91C1C] rounded-full flex flex-col items-center justify-center hover:bg-[#B91C1C] transition-colors shadow-lg">
              <span className="text-white text-3xl">SOS</span>
              <span className="text-white text-xs mt-1">Tap to send alert</span>
            </button>
          </div>
        </div>

        {/* Share Live Location */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#111111]">Share Live Location</h3>
            <div className="w-12 h-6 bg-[#E5E7EB] rounded-full relative">
              <div className="absolute right-1 top-0.5 w-4 h-4 bg-white border border-[#D1D5DB] rounded-full"></div>
            </div>
          </div>
          <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-3">
            <p className="text-xs text-[#6B7280] mb-1">Share with:</p>
            <p className="text-[#7C3AED]">Asha Kumari (Caregiver)</p>
            <p className="text-[#6B7280]">+91 98765 43210</p>
          </div>
          <button className="w-full mt-3 bg-white border-2 border-[#C4B5FD] text-[#7C3AED] py-2 rounded-lg hover:bg-[#F3E8FF] transition-colors flex items-center justify-center gap-2">
            <UserPlus className="w-4 h-4" />
            Change Caregiver
          </button>
        </div>

        {/* Emergency Contacts */}
        <div>
          <h3 className="text-[#111111] mb-3">Emergency Contacts</h3>
          <div className="space-y-3">
            <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4 flex items-center gap-3">
              <div className="flex-1">
                <p className="text-[#111111]">Ravi Sharma</p>
                <p className="text-[#6B7280]">Brother - +91 99887 76455</p>
              </div>
              <button className="w-10 h-10 bg-[#A7F3D0] rounded-lg flex items-center justify-center hover:bg-[#6EE7B7] transition-colors">
                <Phone className="w-5 h-5 text-[#059669]" />
              </button>
              <button className="w-10 h-10 bg-white border-2 border-[#E5E7EB] rounded-lg flex items-center justify-center hover:bg-[#F9FAFB] transition-colors">
                <Edit className="w-5 h-5 text-[#6B7280]" />
              </button>
            </div>

            <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4 flex items-center gap-3">
              <div className="flex-1">
                <p className="text-[#111111]">Sunita Verma</p>
                <p className="text-[#6B7280]">Neighbor - +91 88776 65544</p>
              </div>
              <button className="w-10 h-10 bg-[#A7F3D0] rounded-lg flex items-center justify-center hover:bg-[#6EE7B7] transition-colors">
                <Phone className="w-5 h-5 text-[#059669]" />
              </button>
              <button className="w-10 h-10 bg-white border-2 border-[#E5E7EB] rounded-lg flex items-center justify-center hover:bg-[#F9FAFB] transition-colors">
                <Edit className="w-5 h-5 text-[#6B7280]" />
              </button>
            </div>

            <button className="w-full border-2 border-dashed border-[#C4B5FD] text-[#7C3AED] py-3 rounded-2xl hover:bg-[#F3E8FF] transition-colors flex items-center justify-center gap-2">
              <UserPlus className="w-5 h-5" />
              Add Emergency Contact
            </button>
          </div>
        </div>

        {/* Auto-Call Settings */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
          <h3 className="text-[#111111] mb-4">Auto-Call Settings</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[#111111]">Auto-call primary contact</span>
              <div className="w-12 h-6 bg-[#7C3AED] rounded-full relative">
                <div className="absolute right-1 top-0.5 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#111111]">Send SMS with GPS location</span>
              <div className="w-12 h-6 bg-[#7C3AED] rounded-full relative">
                <div className="absolute right-1 top-0.5 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Safety Tips */}
        <div className="bg-[#E0F2FE] border-2 border-[#BAE6FD] rounded-2xl p-4 flex gap-3">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-[#0284C7]">💡</span>
          </div>
          <div className="flex-1">
            <p className="text-[#111111] mb-1">Safety Tips</p>
            <p className="text-[#6B7280]">In case of an emergency, try to stay calm and move to a safe location if possible. Keep your emergency contacts updated.</p>
          </div>
          <button className="flex-shrink-0">
            <Volume2 className="w-5 h-5 text-[#0284C7]" />
          </button>
        </div>
      </div>
    </div>
  );
}