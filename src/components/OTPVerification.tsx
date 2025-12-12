import { useState, useRef, useEffect } from 'react';

interface OTPVerificationProps {
  mobile: string;
  onComplete: () => void;
}

export function OTPVerification({ mobile, onComplete }: OTPVerificationProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value[0];
    }

    if (/^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Move to next input
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (otp.every(digit => digit !== '')) {
      // In a real app, you'd verify the OTP here
      onComplete();
    }
  };

  const isComplete = otp.every(digit => digit !== '');

  return (
    <div className="min-h-screen bg-white flex items-center justify-center ">
      <div className="w-full max-w-md bg-[#FAF7FF] border-2 border-[#A78BFA] rounded-3xl overflow-hidden flex flex-col min-h-[600px]">
        <div className="flex-1 p-6">
          {/* Progress indicator */}
          <div className="flex gap-2 mb-8">
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#E9D5FF] rounded"></div>
          </div>

          <h1 className="text-[#111111] mb-2">Verify Your Number</h1>
          <p className="text-[#6B7280] mb-8">
            Enter the 6-digit code sent to +91 {mobile}
          </p>

          {/* OTP Input */}
          <div className="flex gap-3 justify-center mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => inputRefs.current[index] = el}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-14 bg-white border-2 border-[#FBCFE8] rounded-xl text-center text-[#111111] outline-none focus:border-[#F472B6] transition-colors"
              />
            ))}
          </div>

          {/* Resend button */}
          <div className="text-center">
            <button className="text-[#7C3AED] hover:text-[#6D28D9] transition-colors">
              Didn't receive code? Resend OTP
            </button>
          </div>
        </div>

        <div className="p-6">
          <button
            onClick={handleVerify}
            disabled={!isComplete}
            className={`w-full py-4 rounded-xl border-2 transition-colors ${
              isComplete
                ? 'bg-[#7C3AED] border-[#7C3AED] text-white hover:bg-[#6D28D9]'
                : 'bg-[#E9D5FF] border-[#E9D5FF] text-[#A78BFA] cursor-not-allowed'
            }`}
          >
            Verify & Continue
          </button>
        </div>
      </div>
    </div>
  );
}