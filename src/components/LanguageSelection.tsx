import React from 'react';
import { Check } from 'lucide-react';
import { useState } from 'react';

interface LanguageSelectionProps {
  onComplete: (language: string) => void;
}

export function LanguageSelection({ onComplete }: LanguageSelectionProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  ];

  const handleContinue = () => {
    if (selectedLanguage) {
      onComplete(selectedLanguage);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl overflow-hidden flex flex-col min-h-[520px] shadow-sm">
        <div className="flex-1 p-6">
          {/* Progress indicator */}
          <div className="flex gap-2 mb-8">
            <div className="flex-1 h-1 bg-[#7C3AED] rounded"></div>
            <div className="flex-1 h-1 bg-[#E9D5FF] rounded"></div>
            <div className="flex-1 h-1 bg-[#E9D5FF] rounded"></div>
            <div className="flex-1 h-1 bg-[#E9D5FF] rounded"></div>
          </div>

          <h1 className="text-[#111111] mb-2">Select Your Language</h1>
          <p className="text-[#6B7280] mb-8">Choose your preferred language for the app</p>

          <div className="space-y-3">
            {languages.map((language) => {
              const isActive = selectedLanguage === language.code;
              return (
                <button
                  key={language.code}
                  onClick={() => setSelectedLanguage(language.code)}
                  className={`w-full bg-white rounded-xl p-4 flex items-center justify-between transition-all shadow-sm ${
                    isActive ? 'ring-2 ring-[#7C3AED]' : 'hover:shadow-md'
                  }`}
                >
                  <div className="text-left">
                    <p className="text-[#111111]">{language.name}</p>
                    <p className="text-[#6B7280]">{language.nativeName}</p>
                  </div>
                  {isActive && (
                    <div className="w-6 h-6 bg-[#7C3AED] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          <button
            onClick={handleContinue}
            disabled={!selectedLanguage}
            className={`w-full py-4 rounded-xl transition-colors shadow-md ${
              selectedLanguage
                ? 'bg-[#7C3AED] text-white hover:bg-[#6D28D9]'
                : 'bg-[#E9D5FF] text-[#A78BFA] cursor-not-allowed'
            }`}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}