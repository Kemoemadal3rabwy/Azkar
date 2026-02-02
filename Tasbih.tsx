import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw, Volume2, VolumeX, ChevronDown } from 'lucide-react';
import { CLICK_SOUND_BASE64, TASBIH_PRESETS } from '../constants';

const Tasbih: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(true);
  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number>(0);
  const [customText, setCustomText] = useState<string>(TASBIH_PRESETS[0].text);
  
  // Load initial state
  useEffect(() => {
    const savedCount = localStorage.getItem('tasbih_count');
    const savedPreset = localStorage.getItem('tasbih_preset_index');
    
    if (savedCount) setCount(parseInt(savedCount));
    if (savedPreset) {
        const idx = parseInt(savedPreset);
        setSelectedPresetIndex(idx);
        setCustomText(TASBIH_PRESETS[idx].text);
    }
  }, []);

  // Save on change
  useEffect(() => {
    localStorage.setItem('tasbih_count', count.toString());
    localStorage.setItem('tasbih_preset_index', selectedPresetIndex.toString());
  }, [count, selectedPresetIndex]);

  const playClick = useCallback(() => {
    if (isSoundEnabled) {
      const audio = new Audio(CLICK_SOUND_BASE64);
      audio.volume = 0.5;
      audio.play().catch(e => console.log('Audio interaction required'));
    }
  }, [isSoundEnabled]);

  const increment = () => {
    const target = TASBIH_PRESETS[selectedPresetIndex].count;
    // Vibrate on target reach
    if (target > 0 && count + 1 === target) {
        if (navigator.vibrate) navigator.vibrate(200);
    }
    
    playClick();
    setCount(prev => prev + 1);
  };

  const reset = () => {
    setCount(0);
  };

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const idx = parseInt(e.target.value);
      setSelectedPresetIndex(idx);
      setCustomText(TASBIH_PRESETS[idx].text);
      setCount(0); // Reset count when changing dhikr
  };

  const currentPreset = TASBIH_PRESETS[selectedPresetIndex];
  const progress = currentPreset.count > 0 ? Math.min((count / currentPreset.count) * 100, 100) : 0;

  return (
    <div className="flex flex-col items-center h-full p-6 bg-stone-50 overflow-y-auto pb-24">
      
      {/* Selector */}
      <div className="w-full max-w-xs mb-6 relative">
          <div className="relative">
            <select 
                value={selectedPresetIndex}
                onChange={handlePresetChange}
                className="w-full appearance-none bg-white border border-stone-200 text-stone-700 py-3 px-4 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-bold text-right dir-rtl"
                dir="rtl"
            >
                {TASBIH_PRESETS.map((preset, idx) => (
                    <option key={idx} value={idx}>
                        {preset.label}
                    </option>
                ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center px-2 text-stone-500">
                <ChevronDown size={20} />
            </div>
          </div>
      </div>

      {/* Display */}
      <div className="bg-emerald-800 text-emerald-50 rounded-3xl p-6 w-full max-w-xs shadow-xl flex flex-col items-center relative overflow-hidden mb-8 min-h-[280px] justify-between">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="white" strokeWidth="2" fill="none"/>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#pattern)"/>
             </svg>
        </div>

        {/* Current Dhikr Text */}
        <div className="z-10 text-center w-full mb-2">
            <p className="font-quran text-xl leading-relaxed min-h-[3.5rem] flex items-center justify-center">
                {customText}
            </p>
        </div>

        {/* Counter */}
        <div className="text-7xl font-mono font-bold tracking-wider z-10 my-2">
          {count.toString().padStart(3, '0')}
        </div>
        
        {/* Progress Bar (if target exists) */}
        {currentPreset.count > 0 && (
            <div className="w-full bg-emerald-900/50 rounded-full h-2 mb-4 z-10 overflow-hidden">
                <div 
                    className="bg-emerald-400 h-full transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        )}
        {currentPreset.count > 0 && (
             <p className="text-xs text-emerald-300 z-10 mb-2">الهدف: {currentPreset.count}</p>
        )}

        {/* Controls */}
        <div className="flex space-x-4 space-x-reverse z-10 w-full justify-between mt-auto">
            <button 
                onClick={reset}
                className="p-3 bg-emerald-700/50 hover:bg-emerald-700 rounded-full text-white transition backdrop-blur-sm"
                aria-label="Reset"
            >
                <RefreshCw size={20} />
            </button>
            <button 
                onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                className="p-3 bg-emerald-700/50 hover:bg-emerald-700 rounded-full text-white transition backdrop-blur-sm"
                aria-label="Toggle Sound"
            >
                {isSoundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
        </div>
      </div>

      {/* Main Button */}
      <button
        onClick={increment}
        className="w-48 h-48 rounded-full bg-gradient-to-b from-stone-100 to-stone-300 shadow-[0_15px_30px_rgba(0,0,0,0.15),inset_0_-8px_10px_rgba(0,0,0,0.1)] active:shadow-[inset_0_5px_15px_rgba(0,0,0,0.2)] active:scale-95 transition-all duration-100 flex items-center justify-center border-[6px] border-white group relative"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent to-white opacity-50 pointer-events-none"></div>
        <div className="w-40 h-40 rounded-full bg-emerald-600 group-hover:bg-emerald-500 shadow-inner flex items-center justify-center transition-colors">
            <span className="text-emerald-50 text-2xl font-bold tracking-widest drop-shadow-md">سبّح</span>
        </div>
      </button>

    </div>
  );
};

export default Tasbih;