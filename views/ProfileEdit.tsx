
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { ArrowLeft, Camera, Check } from 'lucide-react';

interface ProfileEditProps {
  onBack: () => void;
}

const ProfileEdit: React.FC<ProfileEditProps> = ({ onBack }) => {
  const { profile, updateProfile } = useStore();
  const [name, setName] = useState(profile.full_name);
  const [avatar, setAvatar] = useState(profile.avatar_url);

  const avatarPresets = [
    `https://api.dicebear.com/7.x/adventurer/svg?seed=Arijit`,
    `https://api.dicebear.com/7.x/adventurer/svg?seed=Panda`,
    `https://api.dicebear.com/7.x/adventurer/svg?seed=Joy`,
    `https://api.dicebear.com/7.x/adventurer/svg?seed=Sky`,
    `https://api.dicebear.com/7.x/adventurer/svg?seed=Bamboo`,
    `https://api.dicebear.com/7.x/adventurer/svg?seed=Luna`,
  ];

  const handleSave = () => {
    updateProfile({ full_name: name, avatar_url: avatar });
    onBack();
  };

  return (
    <div className="min-h-screen bg-white -mx-4 -mt-8 px-6 pt-8 pb-20 animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Edit Profile</h2>
        <button onClick={handleSave} className="bg-blue-500 text-white p-2 rounded-xl shadow-lg">
          <Check size={20} />
        </button>
      </div>

      <div className="flex flex-col items-center space-y-8">
        {/* Avatar Selection */}
        <div className="relative group">
          <img 
            src={avatar} 
            alt="Profile" 
            className="w-32 h-32 rounded-full border-4 border-blue-100 shadow-2xl object-cover transition-transform group-hover:scale-105" 
          />
          <div className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg border border-gray-100 text-blue-500">
            <Camera size={20} />
          </div>
        </div>

        <div className="w-full space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Your Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-50 p-4 rounded-2xl font-bold text-lg outline-none border-2 border-transparent focus:border-blue-100 transition-all"
              placeholder="Enter your name"
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Choose an Avatar</label>
            <div className="grid grid-cols-3 gap-4">
              {avatarPresets.map((url, idx) => (
                <button 
                  key={idx}
                  onClick={() => setAvatar(url)}
                  className={`relative p-1 rounded-2xl border-2 transition-all ${avatar === url ? 'border-blue-500 scale-105 bg-blue-50' : 'border-transparent bg-gray-50'}`}
                >
                  <img src={url} alt={`Preset ${idx}`} className="w-full aspect-square rounded-xl" />
                  {avatar === url && (
                    <div className="absolute -top-2 -right-2 bg-blue-500 text-white p-1 rounded-full shadow-md">
                      <Check size={10} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-[11px] text-gray-400 font-medium px-8 leading-relaxed">
          Your profile changes are saved locally to your device. 🐼✨
        </p>
      </div>
    </div>
  );
};

export default ProfileEdit;
