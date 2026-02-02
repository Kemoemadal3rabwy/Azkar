import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Tasbih from './components/Tasbih';
import AdhkarList from './components/AdhkarList';
import QuranView from './components/QuranView';
import { ViewState } from './types';
import { ADHKAR_DATA } from './constants';
import { Sun, Moon, Sunrise, Coffee, Heart, BookOpen, Plane, Utensils, MapPin, Home as HomeIcon } from 'lucide-react';

// Home Component
const Home: React.FC<{ setView: (v: ViewState) => void, setAdhkarFilter: (f: any) => void }> = ({ setView, setAdhkarFilter }) => {
  const [randomDhikr, setRandomDhikr] = useState(ADHKAR_DATA[0]);

  useEffect(() => {
    const random = ADHKAR_DATA[Math.floor(Math.random() * ADHKAR_DATA.length)];
    setRandomDhikr(random);
  }, []);

  const handleCategoryClick = (filter: string) => {
      setAdhkarFilter(filter);
      setView(ViewState.ADHKAR);
  };

  return (
    <div className="flex flex-col h-full bg-stone-50 overflow-y-auto pb-24">
      <header className="bg-emerald-600 text-white p-6 rounded-b-3xl shadow-lg mb-6">
        <h1 className="text-2xl font-bold mb-1">أذكاري</h1>
        <p className="text-emerald-100 text-sm opacity-90">حصن المسلم اليومي</p>
      </header>

      <div className="px-4 space-y-6">
        
        {/* Daily Random Dhikr */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
            <h3 className="text-emerald-700 font-bold mb-3 flex items-center">
                <Sun className="ml-2" size={18} />
                ذكر اليوم
            </h3>
            <p className="font-quran text-xl leading-relaxed text-stone-700 mb-2">
                {randomDhikr.text}
            </p>
        </div>

        {/* Quick Categories */}
        <div className="grid grid-cols-2 gap-3">
            <button 
                onClick={() => handleCategoryClick('morning')}
                className="bg-[#E3F2FD] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-blue-500">
                    <Sunrise size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">أذكار الصباح</span>
            </button>

            <button 
                onClick={() => handleCategoryClick('evening')}
                className="bg-[#FFF3E0] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-orange-500">
                    <Sun size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">أذكار المساء</span>
            </button>

             <button 
                onClick={() => handleCategoryClick('sleep')}
                className="bg-[#E8EAF6] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-indigo-500">
                    <Moon size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">أذكار النوم</span>
            </button>

             <button 
                onClick={() => handleCategoryClick('deceased')}
                className="bg-[#F3E5F5] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-purple-500">
                    <Heart size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">أدعية للميت</span>
            </button>
            
            {/* New Categories */}
            <button 
                onClick={() => handleCategoryClick('study')}
                className="bg-[#E0F7FA] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-cyan-600">
                    <BookOpen size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">أدعية المذاكرة</span>
            </button>

             <button 
                onClick={() => handleCategoryClick('travel')}
                className="bg-[#ECEFF1] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-slate-500">
                    <Plane size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">أذكار السفر</span>
            </button>
             
             <button 
                onClick={() => handleCategoryClick('food')}
                className="bg-[#FBE9E7] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-amber-600">
                    <Utensils size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">أذكار الطعام</span>
            </button>

             <button 
                onClick={() => handleCategoryClick('mosque')}
                className="bg-[#E8F5E9] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-emerald-600">
                    <MapPin size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">أذكار المسجد</span>
            </button>

             <button 
                onClick={() => handleCategoryClick('home')}
                className="bg-[#F9FBE7] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-lime-600">
                    <HomeIcon size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">أذكار المنزل</span>
            </button>

             {/* General Adhkar Shortcut */}
             <button 
                onClick={() => { setAdhkarFilter(null); setView(ViewState.ADHKAR); }}
                className="bg-[#E0F2F1] p-4 rounded-2xl flex flex-col items-center justify-center h-28 shadow-sm hover:scale-[1.02] transition-transform"
            >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm text-teal-600">
                    <Coffee size={20} />
                </div>
                <span className="font-bold text-stone-700 text-sm">جميع الأذكار</span>
            </button>
        </div>
        
        {/* Last Read or Prompt */}
        <div className="bg-stone-800 text-stone-200 p-6 rounded-2xl shadow-lg mt-4" onClick={() => setView(ViewState.QURAN)}>
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="font-bold text-lg mb-1">القرآن الكريم</h3>
                    <p className="text-sm text-stone-400">تابع وردك اليومي</p>
                </div>
                <div className="bg-stone-700 p-3 rounded-full">
                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [adhkarFilter, setAdhkarFilter] = useState<string | null>(null);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <Home setView={setCurrentView} setAdhkarFilter={setAdhkarFilter} />;
      case ViewState.ADHKAR:
        return <AdhkarList filter={adhkarFilter as any} onBack={() => { setAdhkarFilter(null); setCurrentView(ViewState.HOME); }} />;
      case ViewState.QURAN:
        return <QuranView />;
      case ViewState.TASBIH:
        return <Tasbih />;
      default:
        return <Home setView={setCurrentView} setAdhkarFilter={setAdhkarFilter} />;
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-w-md mx-auto bg-stone-50 shadow-2xl overflow-hidden relative">
      {renderContent()}
      <Navbar currentView={currentView} setView={(v) => {
          if (v === ViewState.ADHKAR) setAdhkarFilter(null);
          setCurrentView(v);
      }} />
    </div>
  );
};

export default App;