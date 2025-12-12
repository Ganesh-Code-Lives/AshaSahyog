import React, { useRef, useState } from 'react';

interface MobileNumberInputProps {
  onComplete: (mobile: string) => void;
}

export function MobileNumberInput({ onComplete }: MobileNumberInputProps) {
  const [mobileNumber, setMobileNumber] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleContinue = () => {
    if (mobileNumber.length === 10) onComplete(mobileNumber);
  };

  const handleClickWrapper = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6">

        {/* Progress */}
        <div className="flex gap-2 mb-8">
          <div className="flex-1 h-1 bg-[#7C3AED]"></div>
          <div className="flex-1 h-1 bg-[#7C3AED]"></div>
          <div className="flex-1 h-1 bg-[#E9D5FF]"></div>
          <div className="flex-1 h-1 bg-[#E9D5FF]"></div>
        </div>

        <h1 className="text-lg font-semibold text-[#111] mb-1">Enter Mobile Number</h1>
        <p className="text-[#6B7280] mb-6">We'll send you a verification code</p>

        <label className="block text-[#6B7280] mb-2">Mobile Number</label>

        {/* INPUT BOX */}
        <div
          className="flex items-center gap-3 bg-white border-2 border-[#FBCFE8] rounded-xl px-4 py-3 cursor-text"
          onClick={handleClickWrapper}
        >
          <span className="text-[#111111]">+91</span>

          <input
            ref={inputRef}
            type="tel"
            maxLength={10}
            inputMode="numeric"
            pattern="\d*"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
            placeholder="Enter 10 digit number"
            className="flex-1 outline-none text-[#111] placeholder:text-[#9CA3AF]"
            style={{ background: 'transparent' }}
          />
        </div>

        {/* Small spacing before validation text */}
        {mobileNumber.length > 0 && mobileNumber.length < 10 && (
          <p className="text-[#DC2626] text-sm mt-2">
            Please enter a valid 10-digit mobile number
          </p>
        )}

        {/* Increased spacing ABOVE info box */}
        <div className="bg-[#F3E8FF] rounded-xl p-4 mt-8">
          <p className="text-[#6B7280] text-sm leading-relaxed">
            By continuing, you agree to receive SMS verification codes.
          </p>
        </div>

        {/* Increased spacing ABOVE button */}
        <button
          onClick={handleContinue}
          disabled={mobileNumber.length !== 10}
          className={`w-full py-4 mt-8 rounded-xl shadow-md transition ${
            mobileNumber.length === 10
              ? 'bg-[#7C3AED] text-white'
              : 'bg-[#E9D5FF] text-[#A78BFA] cursor-not-allowed'
          }`}
        >
          Send OTP
        </button>
      </div>
    </div>
  );
}
