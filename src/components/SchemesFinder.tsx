import { ArrowLeft, Mic, Bookmark, Volume2 } from 'lucide-react';

interface SchemesFinderProps {
  onBack: () => void;
}

export function SchemesFinder({ onBack }: SchemesFinderProps) {
  return (
    <div className="bg-[#FAF7FF] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b-2 border-[#E9D5FF] p-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
            <ArrowLeft className="w-6 h-6 text-[#111111]" />
          </button>
          <h1 className="text-[#111111]">Scheme Finder</h1>
          <button className="w-10 h-10 flex items-center justify-center">
            <Mic className="w-6 h-6 text-[#7C3AED]" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search disability schemes..."
            className="w-full px-4 py-3 border-2 border-[#E9D5FF] rounded-xl bg-white text-[#111111] placeholder:text-[#6B7280] focus:outline-none focus:border-[#A78BFA]"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2">
            <Mic className="w-5 h-5 text-[#7C3AED]" />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-[#7C3AED] text-white rounded-full whitespace-nowrap border-2 border-[#7C3AED]">
            All
          </button>
          <button className="px-4 py-2 bg-white text-[#111111] rounded-full whitespace-nowrap border-2 border-[#E9D5FF] hover:border-[#A78BFA]">
            Disability Type
          </button>
          <button className="px-4 py-2 bg-white text-[#111111] rounded-full whitespace-nowrap border-2 border-[#E9D5FF] hover:border-[#A78BFA]">
            Age
          </button>
          <button className="px-4 py-2 bg-white text-[#111111] rounded-full whitespace-nowrap border-2 border-[#E9D5FF] hover:border-[#A78BFA]">
            Education
          </button>
        </div>
      </div>

      {/* Schemes List */}
      <div className="p-4 space-y-4">
        {/* Scheme 1 */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-[#7C3AED] pr-4">Disability Pension Scheme</h3>
            <button className="flex-shrink-0">
              <Bookmark className="w-5 h-5 text-[#6B7280]" />
            </button>
          </div>
          <p className="text-[#6B7280] mb-3">Dept of Social Justice & Empowerment</p>
          <p className="text-[#111111] mb-4">
            Provides monthly financial assistance to persons with benchmark disabilities.
          </p>
          <button className="flex items-center gap-2 bg-[#FBCFE8] border-2 border-[#FBCFE8] px-4 py-2 rounded-lg hover:bg-[#F9A8D4] transition-colors">
            <Volume2 className="w-4 h-4 text-[#BE185D]" />
            <span className="text-[#BE185D]">Read Aloud</span>
          </button>
        </div>

        {/* Scheme 2 */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-[#7C3AED] pr-4">Aids & Assistive Devices Grant</h3>
            <button className="flex-shrink-0">
              <Bookmark className="w-5 h-5 text-[#6B7280]" />
            </button>
          </div>
          <p className="text-[#6B7280] mb-3">Ministry of Health and Family Welfare</p>
          <p className="text-[#111111] mb-4">
            Financial aid for purchasing durable, sophisticated and scientifically manufactured modern aids.
          </p>
          <button className="flex items-center gap-2 bg-[#BAE6FD] border-2 border-[#BAE6FD] px-4 py-2 rounded-lg hover:bg-[#7DD3FC] transition-colors">
            <Volume2 className="w-4 h-4 text-[#0284C7]" />
            <span className="text-[#0284C7]">Read Aloud</span>
          </button>
        </div>

        {/* Scheme 3 */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-[#7C3AED] pr-4">Concessional Travel Pass</h3>
            <button className="flex-shrink-0">
              <Bookmark className="w-5 h-5 text-[#6B7280]" />
            </button>
          </div>
          <p className="text-[#6B7280] mb-3">Ministry of Railways</p>
          <p className="text-[#111111] mb-4">
            Offers concessions on train fares for persons with disabilities across various classes of travel.
          </p>
          <button className="flex items-center gap-2 text-white bg-[#A7F3D0] border-2 border-[#A7F3D0] px-4 py-2 rounded-lg hover:bg-[#6EE7B7] transition-colors">
            <Volume2 className="w-4 h-4 text-[#065F46]" />
            <span className="text-[#065F46]">Read Aloud</span>
          </button>
        </div>
      </div>
    </div>
  );
}