import React from 'react';
import { ViewState } from '../types';
import { Home, BookOpen, Moon, Activity } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: ViewState.HOME, label: 'الرئيسية', icon: Home },
    { id: ViewState.ADHKAR, label: 'الأذكار', icon: Moon },
    { id: ViewState.QURAN, label: 'القرآن', icon: BookOpen },
    { id: ViewState.TASBIH, label: 'السبحة', icon: Activity },
  ];

  return (
    <nav className="bg-white border-t border-stone-200 fixed bottom-0 w-full z-50 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${
                isActive ? 'text-emerald-600' : 'text-stone-400 hover:text-stone-600'
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] mt-1 font-bold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
