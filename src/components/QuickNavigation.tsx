import { X, Home, FileText, MapPin, File, Bell, Users, HeadphonesIcon, AlertCircle } from 'lucide-react';

interface QuickNavigationProps {
  onClose: () => void;
  onNavigate: (screen: string) => void;
}

export function QuickNavigation({ onClose, onNavigate }: QuickNavigationProps) {
  const menuItems = [
    { id: 'home', icon: Home, label: 'Home', color: 'bg-gray-100' },
    { id: 'schemes', icon: FileText, label: 'Find Schemes', color: 'bg-gray-100' },
    { id: 'hospitals', icon: MapPin, label: 'Nearby Hospitals', color: 'bg-gray-100' },
    { id: 'documents', icon: File, label: 'My Documents', color: 'bg-gray-100' },
    { id: 'reminders', icon: Bell, label: 'My Reminders', color: 'bg-gray-100' },
    { id: 'profile', icon: Users, label: 'Profile', color: 'bg-gray-100' },
    { id: 'support', icon: HeadphonesIcon, label: 'Support', color: 'bg-gray-100' },
    { id: 'sos', icon: AlertCircle, label: 'Emergency SOS', color: 'bg-gray-900' },
  ];

  const handleNavigate = (screen: string) => {
    onNavigate(screen);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />
      
      {/* Menu */}
      <div className="fixed inset-y-0 left-0 w-80 max-w-[85%] bg-white border-r-2 border-gray-300 z-50 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b-2 border-gray-300 p-4 flex items-center justify-between">
          <h2 className="text-gray-900">Quick Navigation</h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-900" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-300 hover:border-gray-900 transition-all ${item.color}`}
              >
                <div className={`w-10 h-10 border-2 border-gray-400 rounded-lg flex items-center justify-center ${item.id === 'sos' ? 'bg-gray-900' : 'bg-gray-200'}`}>
                  <item.icon className={`w-5 h-5 ${item.id === 'sos' ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <span className={`text-left ${item.id === 'sos' ? 'text-white' : 'text-gray-900'}`}>
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-gray-300 p-4 bg-gray-50">
          <p className="text-gray-600 text-center">AshaSahyog v1.0</p>
        </div>
      </div>
    </>
  );
}
