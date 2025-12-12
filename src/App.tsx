import { Home, FileText, Users, HeadphonesIcon, Calendar, Bell, Plus, MapPin, File, AlertCircle, UserCircle, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { SchemesFinder } from './components/SchemesFinder';
import { HospitalLocator } from './components/HospitalLocator';
import { DocumentVault } from './components/DocumentVault';
import { Reminders } from './components/Reminders';
import { Profile } from './components/Profile';
import { Support } from './components/Support';
import { EmergencySOS } from './components/EmergencySOS';
import { IntroScreen } from './components/IntroScreen';
import { LanguageSelection } from './components/LanguageSelection';
import { MobileNumberInput } from './components/MobileNumberInput';
import { OTPVerification } from './components/OTPVerification';
import { PersonalDetails, PersonalDetailsData } from './components/PersonalDetails';
import { DisabilityDetails, DisabilityDetailsData } from './components/DisabilityDetails';

type OnboardingScreen = 'intro' | 'language' | 'mobile' | 'otp' | 'personal' | 'disability';
type AppScreen = 'home' | 'schemes' | 'hospitals' | 'documents' | 'reminders' | 'profile' | 'support' | 'sos';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [onboardingScreen, setOnboardingScreen] = useState<OnboardingScreen>('intro');
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  
  // User data state
  const [language, setLanguage] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [personalData, setPersonalData] = useState<PersonalDetailsData | null>(null);
  const [disabilityData, setDisabilityData] = useState<DisabilityDetailsData | null>(null);

  // Logout handler
  const handleLogout = () => {
    setIsAuthenticated(false);
    setOnboardingScreen('intro');
    setCurrentScreen('home');
    setLanguage('');
    setMobileNumber('');
    setPersonalData(null);
    setDisabilityData(null);
  };

  // Onboarding flow (unchanged)
  if (!isAuthenticated) {
    if (onboardingScreen === 'intro') {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
          <IntroScreen onStart={() => setOnboardingScreen('language')} />
        </div>
      );
    }

    if (onboardingScreen === 'language') {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
          <LanguageSelection
            onComplete={(selectedLanguage) => {
              setLanguage(selectedLanguage);
              setOnboardingScreen('mobile');
            }}
          />
        </div>
      );
    }

    if (onboardingScreen === 'mobile') {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
          <MobileNumberInput
            onComplete={(mobile) => {
              setMobileNumber(mobile);
              setOnboardingScreen('otp');
            }}
          />
        </div>
      );
    }

    if (onboardingScreen === 'otp') {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
          <OTPVerification
            mobile={mobileNumber}
            onComplete={() => setOnboardingScreen('personal')}
          />
        </div>
      );
    }

    if (onboardingScreen === 'personal') {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
          <PersonalDetails
            onComplete={(data) => {
              setPersonalData(data);
              setOnboardingScreen('disability');
            }}
          />
        </div>
      );
    }

    if (onboardingScreen === 'disability') {
      return (
        <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
          <DisabilityDetails
            onComplete={(data) => {
              setDisabilityData(data);
              setIsAuthenticated(true);
            }}
          />
        </div>
      );
    }
  }

  // Bottom Navigation Component (unchanged)
  const BottomNav = ({ active }: { active: AppScreen }) => (
    <div className="border-t-2 border-[#E9D5FF] bg-white">
      <div className="flex items-center justify-around p-4">
        <button
          onClick={() => setCurrentScreen('home')}
          className="flex flex-col items-center gap-1"
        >
          <Home className={`w-6 h-6 ${active === 'home' ? 'text-[#7C3AED]' : 'text-[#6B7280]'}`} />
          <span className={active === 'home' ? 'text-[#7C3AED]' : 'text-[#6B7280]'}>Home</span>
        </button>
        <button
          onClick={() => setCurrentScreen('schemes')}
          className="flex flex-col items-center gap-1"
        >
          <FileText className={`w-6 h-6 ${active === 'schemes' ? 'text-[#7C3AED]' : 'text-[#6B7280]'}`} />
          <span className={active === 'schemes' ? 'text-[#7C3AED]' : 'text-[#6B7280]'}>Schemes</span>
        </button>
        <button onClick={() => setCurrentScreen('sos')} className="relative">
          <div className={`w-14 h-14 border-2 rounded-full flex items-center justify-center -mt-8 ${active === 'sos' ? 'bg-[#6D28D9] border-[#6D28D9]' : 'bg-[#7C3AED] border-[#7C3AED]'}`}>
            <div className="text-white text-center">
              <div className="text-sm">SOS</div>
            </div>
          </div>
        </button>
        <button
          onClick={() => setCurrentScreen('support')}
          className="flex flex-col items-center gap-1"
        >
          <HeadphonesIcon className={`w-6 h-6 ${active === 'support' ? 'text-[#7C3AED]' : 'text-[#6B7280]'}`} />
          <span className={active === 'support' ? 'text-[#7C3AED]' : 'text-[#6B7280]'}>Support</span>
        </button>
        <button
          onClick={() => setCurrentScreen('profile')}
          className="flex flex-col items-center gap-1"
        >
          <Users className={`w-6 h-6 ${active === 'profile' ? 'text-[#7C3AED]' : 'text-[#6B7280]'}`} />
          <span className={active === 'profile' ? 'text-[#7C3AED]' : 'text-[#6B7280]'}>Profile</span>
        </button>
      </div>
    </div>
  );

  // App screens
  if (currentScreen === 'schemes') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center gap-8 ">
        <div className="app-screen">
          <div className="app-container">
            <SchemesFinder onBack={() => setCurrentScreen('home')} />
          </div>
          <BottomNav active="schemes" />
        </div>
      </div>
    );
  }

  if (currentScreen === 'hospitals') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
        <div className="app-screen">
          <div className="app-container">
            <HospitalLocator onBack={() => setCurrentScreen('home')} />
          </div>
          <BottomNav active="home" />
        </div>
      </div>
    );
  }

  if (currentScreen === 'documents') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
        <div className="app-screen">
          <div className="app-container">
            <DocumentVault onBack={() => setCurrentScreen('home')} />
          </div>
          <BottomNav active="home" />
        </div>
      </div>
    );
  }

  if (currentScreen === 'reminders') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
        <div className="app-screen">
          <div className="app-container">
            <Reminders onBack={() => setCurrentScreen('home')} />
          </div>
          <BottomNav active="home" />
        </div>
      </div>
    );
  }

  if (currentScreen === 'profile') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
        <div className="app-screen">
          <div className="app-container">
            <Profile
              onBack={() => setCurrentScreen('home')}
              personalData={personalData || undefined}
              disabilityData={disabilityData || undefined}
              mobile={mobileNumber}
              onLogout={handleLogout}
            />
          </div>
          <BottomNav active="profile" />
        </div>
      </div>
    );
  }

  if (currentScreen === 'support') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
        <div className="app-screen">
          <div className="app-container">
            <Support onBack={() => setCurrentScreen('home')} />
          </div>
          <BottomNav active="support" />
        </div>
      </div>
    );
  }

  if (currentScreen === 'sos') {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center gap-8 p-4">
        <div className="app-screen">
          <div className="app-container">
            <EmergencySOS onBack={() => setCurrentScreen('home')} />
          </div>
          <BottomNav active="sos" />
        </div>
      </div>
    );
  }

  // Home screen (restored to original look)
  return (
    <div className="min-h-screen flex items-center justify-center gap-8 ">
      <div className="app-screen">
        {/* restore the original home-card wrapper to keep previous look */}
        <div className="w-full max-w-md bg-[#FAF7FF] rounded-3xl overflow-hidden mx-auto">
          {/* Header */}
          <div className="bg-white border-b-2 border-[#E9D5FF] p-6 relative">
            <p className="text-xs text-[#6B7280] mb-1">Hello</p>
            <h1 className="text-[#111111]">Welcome, {personalData?.fullName || 'User'}</h1>
            <button
              onClick={() => setCurrentScreen('profile')}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#FBCFE8] border-2 border-[#FBCFE8] flex items-center justify-center hover:bg-[#F9A8D4] transition-colors"
            >
              <UserCircle className="w-6 h-6 text-[#831843]" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4 hover:border-[#A78BFA] transition-colors cursor-pointer relative" onClick={() => setCurrentScreen('schemes')}>
                <div className="w-10 h-10 bg-[#C4B5FD] rounded-lg flex items-center justify-center mb-3">
                  <File className="w-5 h-5 text-[#7C3AED]" />
                </div>
                <p className="text-[#111111]">Find Schemes</p>
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F3E8FF] flex items-center justify-center">
                  <Volume2 className="w-4 h-4 text-[#A78BFA]" />
                </div>
              </div>

              <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4 hover:border-[#A78BFA] transition-colors cursor-pointer relative" onClick={() => setCurrentScreen('hospitals')}>
                <div className="w-10 h-10 bg-[#A7F3D0] rounded-lg flex items-center justify-center mb-3">
                  <Plus className="w-5 h-5 text-[#059669]" />
                </div>
                <p className="text-[#111111]">Nearby Hospitals</p>
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#D1FAE5] flex items-center justify-center">
                  <Volume2 className="w-4 h-4 text-[#10B981]" />
                </div>
              </div>

              <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4 hover:border-[#A78BFA] transition-colors cursor-pointer relative" onClick={() => setCurrentScreen('documents')}>
                <div className="w-10 h-10 bg-[#BAE6FD] rounded-lg flex items-center justify-center mb-3">
                  <FileText className="w-5 h-5 text-[#0284C7]" />
                </div>
                <p className="text-[#111111]">My Documents</p>
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#E0F2FE] flex items-center justify-center">
                  <Volume2 className="w-4 h-4 text-[#0EA5E9]" />
                </div>
              </div>

              <div className="bg-white border-2 border-[#E9D5FF] rounded-2xl p-4 hover:border-[#A78BFA] transition-colors cursor-pointer relative" onClick={() => setCurrentScreen('reminders')}>
                <div className="w-10 h-10 bg-[#FBCFE8] rounded-lg flex items-center justify-center mb-3">
                  <Bell className="w-5 h-5 text-[#BE185D]" />
                </div>
                <p className="text-[#111111]">My Reminders</p>
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FCE7F3] flex items-center justify-center">
                  <Volume2 className="w-4 h-4 text-[#EC4899]" />
                </div>
              </div>
            </div>

            {/* Today at a Glance */}
            <div>
              <h2 className="text-[#111111] mb-4">Today at a Glance</h2>
              <div className="space-y-3">
                <div className="bg-white border-2 border-[#E9D5FF] rounded-xl p-4 flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#C4B5FD] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-[#7C3AED]" />
                  </div>
                  <div>
                    <p className="text-[#111111]">Doctor's Appointment</p>
                    <p className="text-[#6B7280]">Today at 2:00 PM</p>
                  </div>
                </div>

                <div className="bg-white border-2 border-[#E9D5FF] rounded-xl p-4 flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#FBCFE8] rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-[#BE185D]" />
                  </div>
                  <div>
                    <p className="text-[#111111]">Disability Certificate Renewal</p>
                    <p className="text-[#6B7280]">Due in 5 days</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Schemes */}
            <div>
              <h2 className="text-[#111111] mb-4">Recommended Schemes</h2>
              <div id="recommend" className="flex gap-3 overflow-x-auto pb-2">
                <div className="bg-white border-2 border-[#E9D5FF] rounded-xl p-4 min-w-[260px]">
                  <p className="text-[#7C3AED] mb-2">Financial Aid Program</p>
                  <p className="text-[#6B7280] mb-3">Provides monthly financial assistance to persons with benchmark disabilities to support their basic needs....</p>
                  <button className="text-white bg-[#7C3AED] px-4 py-2 rounded-lg hover:bg-[#6D28D9] transition-colors">
                    Learn More
                  </button>
                </div>

                <div className="bg-white border-2 border-[#E9D5FF] rounded-xl p-4 min-w-[260px]">
                  <p className="text-[#10B981] mb-2">Assistive Devices</p>
                  <p className="text-[#6B7280] mb-3">Offers financial assistance for purchasing durable, advanced, and scientifically designed assistive devices.....</p>
                  <button className="text-white bg-[#10B981] px-4 py-2 rounded-lg hover:bg-[#059669] transition-colors">
                    Learn More
                  </button>
                </div>
                <div className="bg-white border-2 border-[#E9D5FF] rounded-xl p-4 min-w-[260px]">
                  <p className="text-[#7C3AED] mb-2">Concessional Travel Pass</p>
                  <p className="text-[#6B7280] mb-3">Provides concessions on train fares for persons with disabilities across multiple travel classes.....</p>
                  <button className="text-white bg-[#7C3AED] px-4 py-2 rounded-lg hover:bg-[#6D28D9] transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <BottomNav active="home" />
      </div>
    </div>
  );
}
