import React, { useState, useEffect } from 'react';
import { Dhikr } from '../types';
import { ADHKAR_DATA } from '../constants';
import { Share2, Copy, Check, Plus, X, Save } from 'lucide-react';

interface AdhkarListProps {
  filter: 'morning' | 'evening' | 'sleep' | 'deceased' | 'study' | 'travel' | 'food' | 'mosque' | 'home' | null;
  onBack?: () => void;
}

const AdhkarList: React.FC<AdhkarListProps> = ({ filter, onBack }) => {
  const [copiedId, setCopiedId] = useState<number | string | null>(null);
  const [customAdhkar, setCustomAdhkar] = useState<Dhikr[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [newDhikrText, setNewDhikrText] = useState('');
  const [newDhikrCount, setNewDhikrCount] = useState(1);
  const [newDhikrCategory, setNewDhikrCategory] = useState<any>('random');

  useEffect(() => {
    const saved = localStorage.getItem('custom_adhkar');
    if (saved) {
      try {
        setCustomAdhkar(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse custom adhkar", e);
      }
    }
  }, []);

  const saveToLocalStorage = (adhkar: Dhikr[]) => {
    localStorage.setItem('custom_adhkar', JSON.stringify(adhkar));
  };

  const handleAddDhikr = () => {
    if (!newDhikrText.trim()) return;

    const newDhikr: Dhikr = {
      id: Date.now(), // Use timestamp as unique ID
      text: newDhikrText,
      count: newDhikrCount,
      category: newDhikrCategory,
      reference: 'ذكر خاص'
    };

    const updated = [...customAdhkar, newDhikr];
    setCustomAdhkar(updated);
    saveToLocalStorage(updated);
    
    // Reset and Close
    setNewDhikrText('');
    setNewDhikrCount(1);
    setIsModalOpen(false);
  };

  // Combine static and custom data
  const allAdhkar = [...ADHKAR_DATA, ...customAdhkar];

  const filteredData = filter 
    ? allAdhkar.filter(d => d.category === filter)
    : allAdhkar;

  const handleCopy = (text: string, id: number | string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShare = async (text: string) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ذكر من تطبيق أذكاري',
          text: text,
        });
      } catch (err) {
        console.log('Error sharing', err);
      }
    } else {
        alert('المشاركة غير مدعومة في هذا المتصفح');
    }
  };

  const getTitle = () => {
      switch(filter) {
          case 'morning': return 'أذكار الصباح';
          case 'evening': return 'أذكار المساء';
          case 'sleep': return 'أذكار النوم';
          case 'deceased': return 'أدعية للميت';
          case 'study': return 'أدعية المذاكرة';
          case 'travel': return 'أذكار السفر';
          case 'food': return 'أذكار الطعام';
          case 'mosque': return 'أذكار المسجد';
          case 'home': return 'أذكار المنزل';
          default: return 'جميع الأذكار';
      }
  };

  return (
    <div className="h-full flex flex-col bg-stone-50 relative">
      <div className="bg-white shadow-sm p-4 sticky top-0 z-20 flex items-center justify-between">
        <h2 className="text-xl font-bold text-emerald-800">{getTitle()}</h2>
        {onBack && (
            <button onClick={onBack} className="text-sm text-stone-500 hover:text-emerald-600">
                العودة
            </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-24 space-y-4">
        {filteredData.length === 0 ? (
           <div className="text-center text-stone-400 mt-10">
              <p>لا توجد أذكار في هذه القائمة.</p>
           </div>
        ) : (
          filteredData.map((item) => (
            <div key={item.id} className="bg-white rounded-xl p-5 shadow-sm border border-stone-100">
              <p className="font-quran text-2xl text-stone-800 leading-relaxed mb-4">
                {item.text}
              </p>
              
              {item.reference && (
                  <p className="text-xs text-stone-500 mb-3 block">
                      {item.reference}
                  </p>
              )}
              
              {item.reward && (
                <div className="bg-emerald-50 p-2 rounded-lg mb-3">
                  <p className="text-xs text-emerald-700">
                    <span className="font-bold">الفضل:</span> {item.reward}
                  </p>
                </div>
              )}

              <div className="flex justify-between items-center border-t border-stone-100 pt-3 mt-2">
                <span className="bg-stone-100 text-stone-600 text-xs px-3 py-1 rounded-full font-bold">
                  عدد المرات: {item.count}
                </span>
                
                <div className="flex space-x-3 space-x-reverse">
                  <button 
                    onClick={() => handleCopy(item.text, item.id)}
                    className={`p-2 rounded-full transition-colors ${copiedId === item.id ? 'bg-green-100 text-green-600' : 'bg-stone-50 text-stone-500 hover:bg-stone-100'}`}
                  >
                    {copiedId === item.id ? <Check size={18} /> : <Copy size={18} />}
                  </button>
                  <button 
                    onClick={() => handleShare(item.text)}
                    className="p-2 rounded-full bg-stone-50 text-stone-500 hover:bg-stone-100 transition-colors"
                  >
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
        
        <div className="flex justify-center mt-6 mb-8">
            <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-emerald-600 text-white px-6 py-3 rounded-full shadow hover:bg-emerald-700 transition flex items-center"
            >
                <Plus size={18} className="ml-2" />
                ذكر جديد
            </button>
        </div>
      </div>

      {/* Add Dhikr Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-sm p-6 shadow-xl animate-in slide-in-from-bottom-10 fade-in duration-200">
                <div className="flex justify-between items-center mb-4 border-b pb-3">
                    <h3 className="font-bold text-lg text-emerald-800">إضافة ذكر جديد</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-red-500">
                        <X size={24} />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-stone-700 mb-1">نص الذكر</label>
                        <textarea 
                            value={newDhikrText}
                            onChange={(e) => setNewDhikrText(e.target.value)}
                            className="w-full border border-stone-200 rounded-lg p-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-quran text-lg h-24 resize-none"
                            placeholder="اكتب الذكر هنا..."
                        ></textarea>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="block text-sm font-bold text-stone-700 mb-1">العدد</label>
                            <input 
                                type="number" 
                                min="1"
                                value={newDhikrCount}
                                onChange={(e) => setNewDhikrCount(parseInt(e.target.value) || 1)}
                                className="w-full border border-stone-200 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-center"
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-bold text-stone-700 mb-1">التصنيف</label>
                            <select 
                                value={newDhikrCategory}
                                onChange={(e) => setNewDhikrCategory(e.target.value)}
                                className="w-full border border-stone-200 rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
                            >
                                <option value="morning">أذكار الصباح</option>
                                <option value="evening">أذكار المساء</option>
                                <option value="sleep">أذكار النوم</option>
                                <option value="deceased">أدعية للميت</option>
                                <option value="study">أدعية المذاكرة</option>
                                <option value="travel">أذكار السفر</option>
                                <option value="food">أذكار الطعام</option>
                                <option value="mosque">أذكار المسجد</option>
                                <option value="home">أذكار المنزل</option>
                                <option value="random">عام</option>
                            </select>
                        </div>
                    </div>

                    <button 
                        onClick={handleAddDhikr}
                        disabled={!newDhikrText.trim()}
                        className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center mt-2"
                    >
                        <Save size={18} className="ml-2" />
                        حفظ الذكر
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default AdhkarList;