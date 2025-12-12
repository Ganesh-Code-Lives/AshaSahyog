import { ArrowLeft, SlidersHorizontal, Plus, Minus, Volume2, Navigation, Phone } from 'lucide-react';
import { MapPin } from 'lucide-react';

interface HospitalLocatorProps {
  onBack: () => void;
}

export function HospitalLocator({ onBack }: HospitalLocatorProps) {
  return (
    <div className="bg-[#FAF7FF] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b-2 border-[#E9D5FF] p-4 flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
          <ArrowLeft className="w-6 h-6 text-[#111111]" />
        </button>
        <h1 className="text-[#111111]">Hospital Locator</h1>
        <button className="w-10 h-10 flex items-center justify-center">
          <SlidersHorizontal className="w-6 h-6 text-[#6B7280]" />
        </button>
      </div>

      {/* Map Area */}
      <div className="bg-[#D1FAE5] border-2 border-[#A7F3D0] h-64 relative m-4 rounded-2xl overflow-hidden">
        {/* Simplified map representation */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5]">
          {/* Map pins */}
          <div className="absolute top-12 left-16">
            <MapPin className="w-8 h-8 text-[#7C3AED] fill-[#A78BFA]" />
          </div>
          <div className="absolute top-24 left-32">
            <MapPin className="w-8 h-8 text-[#7C3AED] fill-[#A78BFA]" />
          </div>
          <div className="absolute top-16 right-24">
            <MapPin className="w-8 h-8 text-[#7C3AED] fill-[#A78BFA]" />
          </div>
          <div className="absolute bottom-20 left-24">
            <MapPin className="w-8 h-8 text-[#7C3AED] fill-[#A78BFA]" />
          </div>
          <div className="absolute bottom-16 right-20">
            <MapPin className="w-8 h-8 text-[#7C3AED] fill-[#A78BFA]" />
          </div>
          <div className="absolute top-32 left-44">
            <MapPin className="w-8 h-8 text-[#7C3AED] fill-[#A78BFA]" />
          </div>
        </div>
        
        {/* Map controls */}
        <div className="absolute right-4 top-4 space-y-2">
          <button className="w-12 h-12 bg-[#7C3AED] border-2 border-[#7C3AED] rounded-full flex items-center justify-center shadow-lg">
            <Plus className="w-5 h-5 text-white" />
          </button>
          <button className="w-12 h-12 bg-[#7C3AED] border-2 border-[#7C3AED] rounded-full flex items-center justify-center shadow-lg">
            <Minus className="w-5 h-5 text-white" />
          </button>
        </div>

        <button className="absolute right-4 bottom-4 w-12 h-12 bg-white border-2 border-white rounded-full flex items-center justify-center shadow-lg">
          <Volume2 className="w-5 h-5 text-[#7C3AED]" />
        </button>
      </div>

      {/* Nearby Hospitals List */}
      <div className="px-4">
        <h2 className="text-[#111111] mb-4">Nearby Hospitals</h2>
        
        <div className="space-y-4">
          {/* Hospital 1 */}
          <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
            <h3 className="text-[#111111] mb-1">City General Hospital</h3>
            <p className="text-[#6B7280] mb-3">2.5 km | 123 Health St, Medtown</p>
            
            <div className="flex gap-2 mb-3">
              <div className="w-10 h-10 bg-[#BAE6FD] rounded-lg flex items-center justify-center">
                <span className="text-[#0284C7]">🏥</span>
              </div>
              <div className="w-10 h-10 bg-[#BAE6FD] rounded-lg flex items-center justify-center">
                <span className="text-[#0284C7]">🏢</span>
              </div>
              <div className="w-10 h-10 bg-[#BAE6FD] rounded-lg flex items-center justify-center">
                <span className="text-[#0284C7]">👥</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-[#7C3AED] text-white border-2 border-[#7C3AED] px-4 py-2 rounded-lg hover:bg-[#6D28D9] transition-colors">
                <Navigation className="w-4 h-4" />
                Navigate
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-white text-[#7C3AED] border-2 border-[#E9D5FF] px-4 py-2 rounded-lg hover:bg-[#F3E8FF] transition-colors">
                <Phone className="w-4 h-4" />
                Call
              </button>
            </div>
          </div>

          {/* Hospital 2 */}
          <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
            <h3 className="text-[#111111] mb-1">Community Health Center</h3>
            <p className="text-[#6B7280] mb-3">3.1 km | 456 Care Ave, Wellsville</p>
            
            <div className="flex gap-2 mb-3">
              <div className="w-10 h-10 bg-[#BAE6FD] rounded-lg flex items-center justify-center">
                <span className="text-[#0284C7]">🏥</span>
              </div>
              <div className="w-10 h-10 bg-[#FBCFE8] rounded-lg flex items-center justify-center">
                <span className="text-[#BE185D]">💊</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-[#7C3AED] text-white border-2 border-[#7C3AED] px-4 py-2 rounded-lg hover:bg-[#6D28D9] transition-colors">
                <Navigation className="w-4 h-4" />
                Navigate
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-white text-[#7C3AED] border-2 border-[#E9D5FF] px-4 py-2 rounded-lg hover:bg-[#F3E8FF] transition-colors">
                <Phone className="w-4 h-4" />
                Call
              </button>
            </div>
          </div>

          {/* Hospital 3 */}
          <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
            <h3 className="text-[#111111] mb-1">St. Jude's Medical Institute</h3>
            <p className="text-[#6B7280] mb-3">4.8 km | 789 Hope Blvd, Cityview</p>
            
            <div className="flex gap-2 mb-3">
              <div className="w-10 h-10 bg-[#BAE6FD] rounded-lg flex items-center justify-center">
                <span className="text-[#0284C7]">🏥</span>
              </div>
              <div className="w-10 h-10 bg-[#BAE6FD] rounded-lg flex items-center justify-center">
                <span className="text-[#0284C7]">🏢</span>
              </div>
              <div className="w-10 h-10 bg-[#BAE6FD] rounded-lg flex items-center justify-center">
                <span className="text-[#0284C7]">👥</span>
              </div>
              <div className="w-10 h-10 bg-[#A7F3D0] rounded-lg flex items-center justify-center">
                <span className="text-[#065F46]">✚</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 bg-[#7C3AED] text-white border-2 border-[#7C3AED] px-4 py-2 rounded-lg hover:bg-[#6D28D9] transition-colors">
                <Navigation className="w-4 h-4" />
                Navigate
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 bg-white text-[#7C3AED] border-2 border-[#E9D5FF] px-4 py-2 rounded-lg hover:bg-[#F3E8FF] transition-colors">
                <Phone className="w-4 h-4" />
                Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}