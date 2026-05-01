import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SettingsCard } from '../components/settings/SettingsCard';
import { InputField } from '../components/settings/InputField';
import { User, Sun, Moon, Laptop, Upload } from 'lucide-react';

export function SettingsPage() {
  const { currentUser, updateCurrentUser, theme, toggleTheme } = useApp();
  
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: 'admin@insightgrid.com' // Mock email since it wasn't in currentUser initially
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setProfileForm(prev => ({
        ...prev,
        name: currentUser.name
      }));
    }
  }, [currentUser]);

  const handleProfileSave = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    // Simulate API call
    setTimeout(() => {
      updateCurrentUser({ name: profileForm.name });
      setIsSaving(false);
      setSaveSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 800);
  };

  return (
    <div className="max-w-4xl space-y-6 animate-in fade-in duration-500 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-primary">Settings</h1>
        <p className="text-secondary mt-1">Manage your account preferences and system settings.</p>
      </div>

      {/* Step 1: Profile Settings */}
      <SettingsCard 
        title="Profile Information" 
        description="Update your account's profile information and email address."
      >
        <form onSubmit={handleProfileSave} className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <div className="relative group">
              <div className="w-20 h-20 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center text-2xl font-bold text-purple-700 dark:text-purple-300 ring-4 ring-[var(--bg-primary)]">
                {profileForm.name.charAt(0)}
              </div>
              <button 
                type="button"
                className="absolute bottom-0 right-0 p-1.5 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors shadow-sm"
                title="Upload Photo"
              >
                <Upload size={14} />
              </button>
            </div>
            
            <div className="flex-1 w-full space-y-4">
              <InputField 
                label="Full Name" 
                value={profileForm.name} 
                onChange={(e) => setProfileForm({...profileForm, name: e.target.value})} 
                placeholder="Your Name"
              />
              <InputField 
                label="Email Address" 
                type="email"
                value={profileForm.email} 
                onChange={(e) => setProfileForm({...profileForm, email: e.target.value})} 
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <div className="text-sm">
              <span className="text-secondary">Current Role: </span>
              <span className="font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 dark:bg-slate-800 dark:text-gray-300">
                {currentUser.role}
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              {saveSuccess && (
                <span className="text-sm font-medium text-green-600 dark:text-green-400 animate-in fade-in">
                  Saved successfully!
                </span>
              )}
              <button 
                type="submit"
                disabled={isSaving}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-70 font-medium min-w-[100px]"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </SettingsCard>

      {/* Step 2: Appearance Settings */}
      <SettingsCard 
        title="Appearance" 
        description="Customize how InsightGrid looks on your device."
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ThemeOption 
            icon={Sun} 
            title="Light" 
            active={theme === 'light'} 
            onClick={() => theme !== 'light' && toggleTheme()}
          />
          <ThemeOption 
            icon={Moon} 
            title="Dark" 
            active={theme === 'dark'} 
            onClick={() => theme !== 'dark' && toggleTheme()}
          />
          <ThemeOption 
            icon={Laptop} 
            title="System" 
            active={false} // System toggle requires slightly more complex logic, we'll keep it simple for UI mockup
            onClick={() => alert("System theme sync requires OS listener integration. Functionality simulated.")}
          />
        </div>
      </SettingsCard>
    </div>
  );
}

function ThemeOption({ icon: Icon, title, active, onClick }) {
  return (
    <button 
      type="button"
      onClick={onClick}
      className={`p-4 flex flex-col items-center gap-3 rounded-xl border-2 transition-all ${
        active 
          ? 'border-purple-600 bg-purple-50/50 dark:bg-purple-900/10 text-purple-600 dark:text-purple-400' 
          : 'border-[var(--border-color)] bg-[var(--bg-primary)] text-secondary hover:border-gray-300 dark:hover:border-slate-600'
      }`}
    >
      <Icon size={24} />
      <span className="font-medium text-sm">{title}</span>
    </button>
  );
}
