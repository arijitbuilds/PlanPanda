
import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useStore } from '../store/useStore';

interface PrivacyProps {
  onBack: () => void;
}

const Privacy: React.FC<PrivacyProps> = ({ onBack }) => {
  const { resetApp } = useStore();

  const handleDeleteData = () => {
    if (confirm("This will permanently delete all your tasks, habits, and XP from this device. Are you sure? 🐼💔")) {
      resetApp();
    }
  };

  return (
    <div className="min-h-screen bg-white -mx-4 -mt-8 px-6 pt-8 pb-20 animate-fadeIn">
      <button onClick={onBack} className="p-2 -ml-2 mb-6">
        <ArrowLeft size={24} />
      </button>

      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black">Privacy Policy</h1>
            <p className="text-xs text-gray-400 font-bold">Last updated: Jan 2024</p>
          </div>
        </div>

        <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
          <section>
            <h3 className="text-lg font-bold text-gray-800 mb-2">1. Data Sovereignty</h3>
            <p>
              PlanPanda is designed with a "Local First" approach. All your productivity data—including tasks, habits, routines, and XP—is stored exclusively on your device's local storage. We do not transmit this data to our servers.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-gray-800 mb-2">2. AI Features</h3>
            <p>
              When you use "AI Routine Suggestions," a request is sent to the Google Gemini API. This request contains only the prompt you provide and no personal identifiable information.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold text-gray-800 mb-2">3. Third-Party Services</h3>
            <ul className="list-disc ml-4 space-y-1">
              <li><strong>Google Gemini:</strong> Used for generating motivational messages and routine blocks.</li>
              <li><strong>DiceBear:</strong> Used to generate your adorable adventurer avatars.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-bold text-gray-800 mb-2">4. Security</h3>
            <p>
              You can enable a local app lock (PIN) within the settings to prevent unauthorized access to your PlanPanda app on your physical device.
            </p>
          </section>

          <section className="bg-red-50 p-6 rounded-3xl border border-red-100">
            <h3 className="text-lg font-bold text-red-800 mb-2">5. Data Deletion</h3>
            <p className="text-red-700 opacity-80 mb-4 text-xs">
              Deleting your data will permanently erase all progress. This action is local and instantaneous.
            </p>
            <button 
              onClick={handleDeleteData}
              className="w-full bg-red-500 text-white font-bold py-3 rounded-2xl shadow-lg active:scale-95 transition-transform"
            >
              Clear All Local Data
            </button>
          </section>

          <div className="pt-8 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">Questions? Contact the developer at:</p>
            <p className="font-bold text-indigo-600">arijitmahata2424@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
