import { useState } from 'react';

export interface PersonalDetailsData {
  fullName: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  address: string;
}

interface PersonalDetailsProps {
  onComplete: (data: PersonalDetailsData) => void;
}

export function PersonalDetails({ onComplete }: PersonalDetailsProps) {
  const [formData, setFormData] = useState<PersonalDetailsData>({
    fullName: '',
    email: '',
    dateOfBirth: '',
    gender: '',
    address: '',
  });

  const handleChange = (field: keyof PersonalDetailsData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContinue = () => {
    if (formData.fullName && formData.email && formData.dateOfBirth && formData.gender) {
      onComplete(formData);
    }
  };

  const isValid = formData.fullName && formData.email && formData.dateOfBirth && formData.gender;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center ">
      <div className="w-full max-w-md bg-[#FAF7FF] border-2 border-[#A78BFA] rounded-3xl overflow-hidden flex flex-col min-h-[600px]">
        <div className="flex-1 p-6 overflow-y-auto">
          {/* Progress indicator */}
          <div className="flex gap-2 mb-8">
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
          </div>

          <h1 className="text-[#111111] mb-2">Personal Details</h1>
          <p className="text-[#6B7280] mb-6">Please provide your personal information</p>

          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-[#6B7280] mb-2">Full Name *</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-white border-2 border-[#FBCFE8] rounded-xl px-4 py-3 text-[#111111] placeholder:text-[#9CA3AF] outline-none focus:border-[#F472B6] transition-colors"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[#6B7280] mb-2">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-white border-2 border-[#FBCFE8] rounded-xl px-4 py-3 text-[#111111] placeholder:text-[#9CA3AF] outline-none focus:border-[#F472B6] transition-colors"
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-[#6B7280] mb-2">Date of Birth *</label>
              <input
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                className="w-full bg-white border-2 border-[#FBCFE8] rounded-xl px-4 py-3 text-[#111111] outline-none focus:border-[#F472B6] transition-colors"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-[#6B7280] mb-2">Gender *</label>
              <select
                value={formData.gender}
                onChange={(e) => handleChange('gender', e.target.value)}
                className="w-full bg-white border-2 border-[#FBCFE8] rounded-xl px-4 py-3 text-[#111111] outline-none focus:border-[#F472B6] transition-colors"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>

            {/* Address */}
            <div>
              <label className="block text-[#6B7280] mb-2">Address (Optional)</label>
              <textarea
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="Enter your address"
                rows={3}
                className="w-full bg-white border-2 border-[#FBCFE8] rounded-xl px-4 py-3 text-[#111111] placeholder:text-[#9CA3AF] outline-none focus:border-[#F472B6] transition-colors resize-none"
              />
            </div>
          </div>
        </div>

        <div className="p-6">
          <button
            onClick={handleContinue}
            disabled={!isValid}
            className={`w-full py-4 rounded-xl border-2 transition-colors ${
              isValid
                ? 'bg-[#7C3AED] border-[#7C3AED] text-white hover:bg-[#6D28D9]'
                : 'bg-[#E9D5FF] border-[#E9D5FF] text-[#A78BFA] cursor-not-allowed'
            }`}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}