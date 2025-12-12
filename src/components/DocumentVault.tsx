import { ArrowLeft, LayoutGrid, Search, Mic, MoreVertical, Plus, FileText, CreditCard, ClipboardList } from 'lucide-react';

interface DocumentVaultProps {
  onBack: () => void;
}

export function DocumentVault({ onBack }: DocumentVaultProps) {
  return (
    <div className="bg-[#FAF7FF] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b-2 border-[#E9D5FF] p-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
            <ArrowLeft className="w-6 h-6 text-[#111111]" />
          </button>
          <h1 className="text-[#111111]">Document Vault</h1>
          <button className="w-10 h-10 flex items-center justify-center">
            <LayoutGrid className="w-6 h-6 text-[#6B7280]" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6B7280]" />
          <input
            type="text"
            placeholder="Search your documents..."
            className="w-full pl-10 pr-12 py-3 border-2 border-[#E9D5FF] rounded-xl bg-white text-[#111111] placeholder:text-[#6B7280] focus:outline-none focus:border-[#A78BFA]"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2">
            <Mic className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
          <button className="px-4 py-2 bg-[#7C3AED] text-white rounded-full whitespace-nowrap border-2 border-[#7C3AED]">
            All
          </button>
          <button className="px-4 py-2 bg-white text-[#111111] rounded-full whitespace-nowrap border-2 border-[#E9D5FF] hover:border-[#A78BFA]">
            Certificates
          </button>
          <button className="px-4 py-2 bg-white text-[#111111] rounded-full whitespace-nowrap border-2 border-[#E9D5FF] hover:border-[#A78BFA]">
            ID Proofs
          </button>
          <button className="px-4 py-2 bg-white text-[#111111] rounded-full whitespace-nowrap border-2 border-[#E9D5FF] hover:border-[#A78BFA]">
            Medical
          </button>
        </div>
      </div>

      {/* Documents List */}
      <div className="p-4 space-y-3">
        {/* Document 1 - Pink */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-[#FBCFE8] rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6 text-[#BE185D]" />
          </div>
          <div className="flex-1">
            <p className="text-[#111111]">Disability Certificate</p>
            <p className="text-[#6B7280]">Uploaded: 10 Jul 2023</p>
          </div>
          <button className="flex-shrink-0">
            <MoreVertical className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Document 2 - Blue */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-[#BAE6FD] rounded-lg flex items-center justify-center flex-shrink-0">
            <CreditCard className="w-6 h-6 text-[#0284C7]" />
          </div>
          <div className="flex-1">
            <p className="text-[#111111]">Aadhaar Card</p>
            <p className="text-[#6B7280]">Uploaded: 15 Aug 2023</p>
          </div>
          <button className="flex-shrink-0">
            <MoreVertical className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Document 3 - Green */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-[#A7F3D0] rounded-lg flex items-center justify-center flex-shrink-0">
            <ClipboardList className="w-6 h-6 text-[#065F46]" />
          </div>
          <div className="flex-1">
            <p className="text-[#111111]">Medical Prescription</p>
            <p className="text-[#6B7280]">Uploaded: 05 Sep 2023</p>
          </div>
          <button className="flex-shrink-0">
            <MoreVertical className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>
      </div>

      {/* Floating Add Button */}
      <button className="fixed bottom-24 right-8 w-14 h-14 bg-[#7C3AED] border-2 border-[#7C3AED] rounded-full flex items-center justify-center shadow-lg hover:bg-[#6D28D9] transition-colors">
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}