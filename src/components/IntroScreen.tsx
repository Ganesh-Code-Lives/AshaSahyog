import logoImage from "../assets/logo.png";

interface IntroScreenProps {
  onStart: () => void;
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white border-2 border-[#A78BFA] rounded-3xl overflow-hidden flex flex-col min-h-[600px] shadow-xl">

        {/* Top Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-8">

          {/* App Logo */}
          <div className="w-40 h-40 mb-8 flex items-center justify-center">
            <img
              src={logoImage}
              alt="AshaSahyog Logo"
              className="w-full h-full object-contain"
            />
          </div>

          {/* App Name */}
          <h1 id="appname" className="text-3xl font-bold text-[#111111] text-center mb-3">
            AshaSahyog
          </h1>

          {/* Subtitle */}
          <p className="text-[#6B7280] text-center mb-12">
            Your companion for accessibility and support services
          </p>



        </div>

        {/* Bottom Button Area */}
        <div className="p-6 ">
          <button
            onClick={onStart}
            className="w-full bg-gradient-to-r from-[#7C3AED] to-[#818CF8] text-white py-4 rounded-xl border-2 border-[#7C3AED] hover:from-[#6D28D9] hover:to-[#6366F1] transition-all shadow-lg"
          >
            Let&apos;s Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
