// src/components/Support.tsx
import { ArrowLeft, Volume2, Phone, MapPin, ChevronDown, MessageCircle, Mail, PhoneCall, Navigation } from 'lucide-react';
import React from 'react';

interface SupportProps {
  onBack: () => void;
}

export function Support({ onBack }: SupportProps) {
  return (
    <div className="bg-[#FAF7FF] min-h-screen w-full">
      {/* center container: app-container keeps it responsive */}
      <div className="app-container mx-auto p-4">
        {/* Header */}
        <div className="bg-white border-b-2 border-[#E9D5FF] p-4 flex items-center justify-between">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-md">
            <ArrowLeft className="w-6 h-6 text-[#111111]" />
          </button>
          <h1 className="text-[#111111] text-lg font-medium">Help & Assistance</h1>
          <button className="w-10 h-10 flex items-center justify-center rounded-md">
            <Volume2 className="w-6 h-6 text-[#6B7280]" />
          </button>
        </div>

        <div className="pt-4 space-y-6">
          {/* Quick Emergency */}
          <div>
            <h3 className="text-[#111111] mb-3 font-medium">Quick Emergency</h3>

            {/* single column on mobile, 2 columns on sm+ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                className="w-full text-left bg-[#FEE2E2] border border-[#FCA5A5] rounded-2xl p-4 flex flex-row sm:flex-col items-center sm:items-center gap-3 sm:gap-0 hover:border-[#DC2626] transition-colors"
                onClick={() => {/* call ambulance */}}
                aria-label="Call Ambulance"
              >
                <div className="w-12 h-12 flex-shrink-0 bg-white rounded-full flex items-center justify-center border border-[#FCA5A5]">
                  <span className="text-xl">🚑</span>
                </div>
                <div className="flex-1">
                  <p className="text-[#111111] font-medium">Ambulance (108)</p>
                  <p className="text-xs text-[#DC2626] mt-1">Call Now</p>
                </div>
              </button>

              <button
                className="w-full text-left bg-white border border-[#E9D5FF] rounded-2xl p-4 flex flex-row sm:flex-col items-center sm:items-center gap-3 sm:gap-0 hover:border-[#A78BFA] transition-colors"
                onClick={() => {/* call police */}}
                aria-label="Call Police"
              >
                <div className="w-12 h-12 flex-shrink-0 bg-[#F3E8FF] rounded-full flex items-center justify-center border border-[#C4B5FD]">
                  <span className="text-xl">🚓</span>
                </div>
                <div className="flex-1">
                  <p className="text-[#111111] font-medium">Police (100)</p>
                  <p className="text-xs text-[#7C3AED] mt-1">Call Now</p>
                </div>
              </button>

              {/* Fire button: placed as third item - will wrap to next row on small */}
              <button
                className="w-full text-left bg-white border border-[#E9D5FF] rounded-2xl p-4 flex flex-row sm:flex-col items-center sm:items-center gap-3 sm:gap-0 hover:border-[#A78BFA] transition-colors"
                onClick={() => {/* call fire */}}
                aria-label="Call Fire"
              >
                <div className="w-12 h-12 flex-shrink-0 bg-[#F3E8FF] rounded-full flex items-center justify-center border border-[#C4B5FD]">
                  <span className="text-xl">🚒</span>
                </div>
                <div className="flex-1">
                  <p className="text-[#111111] font-medium">Fire (101)</p>
                  <p className="text-xs text-[#7C3AED] mt-1">Call Now</p>
                </div>
              </button>
            </div>
          </div>

          {/* Government Helpline Numbers */}
          <div>
            <h3 className="text-[#111111] mb-3 font-medium">Government Helpline Numbers</h3>
            <div className="space-y-3">
              {[
                { key: 'disability', title: 'Disability Helpline', number: '1800-222-014', iconBg: 'bg-[#FBCFE8]' },
                { key: 'health', title: 'Health Ministry Helpline', number: '1075', iconBg: 'bg-[#BAE6FD]' },
                { key: 'women', title: 'Women & Child Helpline', number: '181', iconBg: 'bg-[#A7F3D0]' }
              ].map(h => (
                <div key={h.key} className="w-full bg-white border border-[#E9D5FF] rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <div className={`${h.iconBg} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <span aria-hidden>♿</span>
                  </div>

                  <div className="flex-1">
                    <p className="text-[#111111] font-medium">{h.title}</p>
                    <p className="text-[#6B7280]">{h.number}</p>
                  </div>

                  {/* call button moves under the text on small screens */}
                  <div className="w-full sm:w-auto sm:ml-2">
                    <button
                      className="w-full sm:w-auto bg-[#A7F3D0] text-[#059669] px-4 py-2 rounded-lg hover:bg-[#6EE7B7] transition-colors flex items-center justify-center gap-2"
                      onClick={() => {/* call */}}
                      aria-label={`Call ${h.title}`}
                    >
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">Call</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Disability Centers Near You */}
          <div>
            <h3 className="text-[#111111] mb-3 font-medium">Disability Centers Near You</h3>
            <div className="bg-[#F3E8FF] border border-[#E9D5FF] rounded-2xl p-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#C4B5FD] rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#7C3AED]" />
                </div>
                <div className="flex-1">
                  <p className="text-[#111111] font-medium">Hope & Care Center</p>
                  <p className="text-[#6B7280]">123 Main St, Anytown</p>
                  <p className="text-[#6B7280]">2.3 km away</p>
                </div>
              </div>
              <button
                className="w-full bg-[#7C3AED] text-white px-4 py-3 rounded-lg hover:bg-[#6D28D9] transition-colors flex items-center justify-center gap-2"
                onClick={() => {/* navigate */}}
              >
                <Navigation className="w-4 h-4" />
                <span>Navigate</span>
              </button>
            </div>
          </div>

          {/* Support Organizations & NGOs */}
          <div>
            <h3 className="text-[#111111] mb-3 font-medium">Support Organizations & NGOs</h3>
            <div className="bg-white border border-[#E9D5FF] rounded-2xl p-4">
              <p className="text-[#111111] mb-2 font-medium">Enable India Foundation</p>
              <p className="text-[#6B7280] mb-3">Dedicated to skilling and employment for persons with disability</p>
              <p className="text-xs text-[#6B7280] mb-4">Services: Skills Training, Job Placement</p>

              <div className="flex flex-col sm:flex-row gap-2">
                <button className="flex-1 w-full sm:w-auto bg-white border border-[#C4B5FD] text-[#7C3AED] px-4 py-3 rounded-lg hover:bg-[#F3E8FF] transition-colors flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>Contact</span>
                </button>
                <button className="flex-1 w-full sm:w-auto bg-[#7C3AED] text-white px-4 py-3 rounded-lg hover:bg-[#6D28D9] transition-colors">
                  Visit Website
                </button>
              </div>
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <div>
            <h3 className="text-[#111111] mb-3 font-medium">Frequently Asked Questions</h3>
            <div className="space-y-3">
              <button className="w-full bg-white border border-[#E9D5FF] rounded-xl p-4 flex items-center justify-between hover:border-[#A78BFA] transition-colors">
                <span className="text-[#111111]">How to apply for a disability certificate?</span>
                <ChevronDown className="w-5 h-5 text-[#6B7280]" />
              </button>

              <button className="w-full bg-white border border-[#E9D5FF] rounded-xl p-4 flex items-center justify-between hover:border-[#A78BFA] transition-colors">
                <span className="text-[#111111]">What government schemes are available?</span>
                <ChevronDown className="w-5 h-5 text-[#6B7280]" />
              </button>
            </div>
          </div>

          {/* Contact Options */}
          <div className="flex flex-col sm:flex-row gap-2 pb-4">
            <button className="flex-1 w-full bg-[#BAE6FD] border border-[#BAE6FD] text-[#0284C7] px-4 py-3 rounded-xl hover:bg-[#7DD3FC] transition-colors flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Chat
            </button>
            <button className="flex-1 w-full bg-[#FBCFE8] border border-[#FBCFE8] text-[#DB2777] px-4 py-3 rounded-xl hover:bg-[#F9A8D4] transition-colors flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              Email
            </button>
            <button className="flex-1 w-full bg-[#A7F3D0] border border-[#A7F3D0] text-[#059669] px-4 py-3 rounded-xl hover:bg-[#6EE7B7] transition-colors flex items-center justify-center gap-2">
              <PhoneCall className="w-5 h-5" />
              Call Rep.
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

