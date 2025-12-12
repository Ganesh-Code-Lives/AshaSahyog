import { ArrowLeft, Settings, Camera, ChevronRight, UserCircle, Lock, Globe, FileText, LogOut } from 'lucide-react';
import { PersonalDetailsData } from './PersonalDetails';
import { DisabilityDetailsData } from './DisabilityDetails';

interface ProfileProps {
  onBack: () => void;
  personalData?: PersonalDetailsData;
  disabilityData?: DisabilityDetailsData;
  mobile?: string;
  onLogout: () => void;
}

export function Profile({ onBack, personalData, disabilityData, mobile, onLogout }: ProfileProps) {
  return (
    <div className=" min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
          <ArrowLeft className="w-6 h-6 text-[#111111]" />
        </button>
        <h1 className="text-[#111111]">Profile</h1>
        <button className="w-10 h-10 flex items-center justify-center">
          <Settings className="w-6 h-6 text-[#6B7280]" />
        </button>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Picture & Info */}
        <div className="flex flex-col items-center py-4">
          <div className="relative mb-3">
            <div className="w-24 h-24 rounded-full bg-[#E5E7EB] border-2 border-[#D1D5DB]"></div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#EC4899] border-2 border-white rounded-full flex items-center justify-center">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
          <h2 className="text-[#111111]">{personalData?.fullName || 'User'}</h2>
          <p className="text-[#6B7280]">{personalData?.email || 'No email provided'}</p>
        </div>

        {/* Personal Information */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
          <h3 className="text-[#111111] mb-4">Personal Information</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#6B7280] mb-1">Full Name</p>
                <p className="text-[#111111]">{personalData?.fullName || 'Not provided'}</p>
              </div>
              <button className="text-[#7C3AED] text-xl">✏️</button>
            </div>

            <div className="h-px bg-[#E9D5FF]"></div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#6B7280] mb-1">Email Address</p>
                <p className="text-[#111111]">{personalData?.email || 'Not provided'}</p>
              </div>
              <button className="text-[#7C3AED] text-xl">✏️</button>
            </div>

            <div className="h-px bg-[#E9D5FF]"></div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#6B7280] mb-1">Phone Number</p>
                <p className="text-[#111111]">{mobile ? `+91 ${mobile}` : 'Not provided'}</p>
              </div>
              <button className="text-[#7C3AED] text-xl">✏️</button>
            </div>

            <div className="h-px bg-[#E9D5FF]"></div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#6B7280] mb-1">Date of Birth</p>
                <p className="text-[#111111]">{personalData?.dateOfBirth ? new Date(personalData.dateOfBirth).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Not provided'}</p>
              </div>
              <button className="text-[#7C3AED] text-xl">✏️</button>
            </div>

            {personalData?.gender && (
              <>
                <div className="h-px bg-[#E9D5FF]"></div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#6B7280] mb-1">Gender</p>
                    <p className="text-[#111111] capitalize">{personalData.gender.replace('-', ' ')}</p>
                  </div>
                  <button className="text-[#7C3AED] text-xl">✏️</button>
                </div>
              </>
            )}

            {personalData?.address && (
              <>
                <div className="h-px bg-[#E9D5FF]"></div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#6B7280] mb-1">Address</p>
                    <p className="text-[#111111]">{personalData.address}</p>
                  </div>
                  <button className="text-[#7C3AED] text-xl">✏️</button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Disability Information */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4">
          <h3 className="text-[#111111] mb-4">Disability Information (Optional)</h3>
          
          {disabilityData?.hasDisability ? (
            <div className="space-y-4">
              <div className="bg-[#E0F2FE] border border-[#BAE6FD] rounded-lg p-3">
                <p className="text-xs text-[#0284C7] mb-1">Disability Type</p>
                <p className="text-[#111111]">{disabilityData.disabilityType || 'Not specified'}</p>
              </div>

              {disabilityData.disabilityPercentage && (
                <div className="bg-[#E0F2FE] border border-[#BAE6FD] rounded-lg p-3">
                  <p className="text-xs text-[#0284C7] mb-1">Disability Percentage</p>
                  <p className="text-[#111111]">{disabilityData.disabilityPercentage}%</p>
                </div>
              )}

              {disabilityData.certificateNumber && (
                <div className="bg-[#E0F2FE] border border-[#BAE6FD] rounded-lg p-3">
                  <p className="text-xs text-[#0284C7] mb-1">Certificate Number</p>
                  <p className="text-[#111111]">{disabilityData.certificateNumber}</p>
                </div>
              )}

              {disabilityData.assistiveDevices.length > 0 && (
                <div className="bg-[#E0F2FE] border border-[#BAE6FD] rounded-lg p-3">
                  <p className="text-xs text-[#0284C7] mb-2">Assistive Devices</p>
                  <div className="flex flex-wrap gap-2">
                    {disabilityData.assistiveDevices.map(device => (
                      <span key={device} className="bg-white border border-[#BAE6FD] text-[#111111] px-3 py-1 rounded-lg">
                        {device}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <button className="w-full flex items-center justify-center gap-2 text-[#0284C7] border-2 border-[#BAE6FD] bg-[#E0F2FE] px-4 py-2 rounded-lg hover:bg-[#BAE6FD] transition-colors">
                ✏️ Edit Disability Category
              </button>
            </div>
          ) : (
            <div className="mb-4">
              <p className="text-xs text-[#6B7280] mb-1">Status</p>
              <p className="text-[#111111]">Not specified</p>
            </div>
          )}
        </div>

        {/* Account Settings */}
        <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl overflow-hidden">
          <h3 className="text-[#111111] p-4 pb-2">Account Settings</h3>
          
          <button className="w-full flex items-center gap-3 p-4 hover:bg-[#FAF7FF] transition-colors border-t-2 border-[#E9D5FF]">
            <div className="w-8 h-8 bg-[#DDD6FE] rounded-lg flex items-center justify-center">
              <UserCircle className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <span className="flex-1 text-left text-[#111111]">Edit Profile</span>
            <ChevronRight className="w-5 h-5 text-[#6B7280]" />
          </button>

          <button className="w-full flex items-center gap-3 p-4 hover:bg-[#FAF7FF] transition-colors border-t-2 border-[#E9D5FF]">
            <div className="w-8 h-8 bg-[#FCE7F3] rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#BE185D]" />
            </div>
            <span className="flex-1 text-left text-[#111111]">Change Password</span>
            <ChevronRight className="w-5 h-5 text-[#6B7280]" />
          </button>

          <button className="w-full flex items-center gap-3 p-4 hover:bg-[#FAF7FF] transition-colors border-t-2 border-[#E9D5FF]">
            <div className="w-8 h-8 bg-[#E0F2FE] rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-[#0284C7]" />
            </div>
            <span className="flex-1 text-left text-[#111111]">Language & Accessibility</span>
            <ChevronRight className="w-5 h-5 text-[#6B7280]" />
          </button>

          <button className="w-full flex items-center gap-3 p-4 hover:bg-[#FAF7FF] transition-colors border-t-2 border-[#E9D5FF]">
            <div className="w-8 h-8 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#059669]" />
            </div>
            <span className="flex-1 text-left text-[#111111]">View Saved Documents</span>
            <ChevronRight className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Log Out */}
        <button className="w-full bg-[#FCE7F3] border-2 border-[#FBCFE8] text-[#BE185D] py-3 rounded-xl hover:bg-[#FBCFE8] transition-colors flex items-center justify-center gap-2" onClick={onLogout}>
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </div>
    </div>
  );
}