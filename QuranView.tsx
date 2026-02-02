import React, { useState, useEffect, useRef } from 'react';
import { Surah, Ayah } from '../types';
import { fetchChapters, fetchVersesByChapter, fetchVersesByJuz } from '../services/quranService';
import { Search, ChevronLeft, ZoomIn, ZoomOut, Bookmark, ArrowLeft, Layers, Book } from 'lucide-react';

const QuranView: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('list');
  const [activeTab, setActiveTab] = useState<'surah' | 'juz'>('surah');
  
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [filteredSurahs, setFilteredSurahs] = useState<Surah[]>([]);
  
  // Detail View State
  const [currentContext, setCurrentContext] = useState<{ type: 'surah' | 'juz', id: number, name: string } | null>(null);
  const [verses, setVerses] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [fontSize, setFontSize] = useState(26);
  const [lastRead, setLastRead] = useState<{ type: 'surah' | 'juz', id: number } | null>(null);

  // Load Last Read & Chapters
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchChapters();
        setSurahs(data.chapters);
        setFilteredSurahs(data.chapters);
        
        const savedLastRead = localStorage.getItem('last_read_data');
        if (savedLastRead) {
            setLastRead(JSON.parse(savedLastRead));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Filter Search
  useEffect(() => {
    if (activeTab === 'juz') return; // No search for Juz tab yet
    if (searchQuery.trim() === '') {
      setFilteredSurahs(surahs);
    } else {
      const q = searchQuery.toLowerCase();
      setFilteredSurahs(surahs.filter(s => 
        s.name_simple.toLowerCase().includes(q) || 
        s.name_arabic.includes(q) || 
        s.id.toString() === q
      ));
    }
  }, [searchQuery, surahs, activeTab]);

  const openSurah = async (surah: Surah) => {
    setLoading(true);
    setViewMode('detail');
    setCurrentContext({ type: 'surah', id: surah.id, name: surah.name_arabic });
    
    const readData = { type: 'surah' as const, id: surah.id };
    localStorage.setItem('last_read_data', JSON.stringify(readData));
    setLastRead(readData);
    
    try {
      const data = await fetchVersesByChapter(surah.id);
      setVerses(data.verses);
    } catch (err) {
      alert('حدث خطأ أثناء تحميل السورة');
      setViewMode('list');
    } finally {
      setLoading(false);
    }
  };

  const openJuz = async (juzId: number) => {
    setLoading(true);
    setViewMode('detail');
    setCurrentContext({ type: 'juz', id: juzId, name: `الجزء ${juzId}` });

    const readData = { type: 'juz' as const, id: juzId };
    localStorage.setItem('last_read_data', JSON.stringify(readData));
    setLastRead(readData);

    try {
      const data = await fetchVersesByJuz(juzId);
      setVerses(data.verses);
    } catch (err) {
      alert('حدث خطأ أثناء تحميل الجزء');
      setViewMode('list');
    } finally {
      setLoading(false);
    }
  };

  const closeReader = () => {
    setViewMode('list');
    setVerses([]);
    setCurrentContext(null);
  };

  const handleContinueReading = () => {
      if (lastRead) {
          if (lastRead.type === 'surah') {
              const surah = surahs.find(s => s.id === lastRead.id);
              if (surah) openSurah(surah);
          } else {
              openJuz(lastRead.id);
          }
      }
  };

  const getSurahName = (chapterId?: number) => {
      if (!chapterId) return '';
      return surahs.find(s => s.id === chapterId)?.name_arabic || '';
  };

  // --- RENDER LIST ---
  if (viewMode === 'list') {
    return (
      <div className="h-full flex flex-col bg-stone-50">
        <div className="p-4 bg-white shadow-sm sticky top-0 z-10">
          <h2 className="text-xl font-bold text-emerald-800 mb-4 text-center">القرآن الكريم</h2>
          
          {/* Continue Reading Banner */}
          {lastRead && !searchQuery && (
              <button 
                onClick={handleContinueReading}
                className="w-full bg-emerald-50 border border-emerald-100 p-3 rounded-xl mb-4 flex items-center justify-between group active:scale-[0.98] transition-all"
              >
                  <div className="flex items-center text-emerald-800">
                      <Bookmark className="ml-2 fill-emerald-600 text-emerald-600" size={20} />
                      <div className="text-right">
                          <p className="text-xs text-emerald-600 font-bold mb-0.5">واصل القراءة</p>
                          <p className="font-bold text-sm">
                              {lastRead.type === 'surah' 
                                ? `سورة ${surahs.find(s => s.id === lastRead.id)?.name_arabic || ''}`
                                : `الجزء ${lastRead.id}`
                              }
                          </p>
                      </div>
                  </div>
                  <ChevronLeft className="text-emerald-400 group-hover:text-emerald-600" size={20} />
              </button>
          )}

          {/* Tabs */}
          <div className="flex p-1 bg-stone-100 rounded-lg mb-4">
              <button 
                onClick={() => setActiveTab('surah')}
                className={`flex-1 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'surah' ? 'bg-white text-emerald-700 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
              >
                  <div className="flex items-center justify-center">
                      <Book size={16} className="ml-2" />
                      السور
                  </div>
              </button>
              <button 
                onClick={() => setActiveTab('juz')}
                className={`flex-1 py-2 rounded-md text-sm font-bold transition-all ${activeTab === 'juz' ? 'bg-white text-emerald-700 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
              >
                  <div className="flex items-center justify-center">
                      <Layers size={16} className="ml-2" />
                      الأجزاء
                  </div>
              </button>
          </div>

          {activeTab === 'surah' && (
            <div className="relative">
                <input
                type="text"
                placeholder="ابحث باسم السورة أو الرقم..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-100 rounded-lg py-3 px-10 text-right focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="absolute right-3 top-3 text-stone-400" size={20} />
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto pb-24">
          {loading ? (
            <div className="flex justify-center items-center h-40">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {activeTab === 'surah' ? (
                  // Surah List
                  filteredSurahs.map((surah) => (
                    <button
                      key={surah.id}
                      onClick={() => openSurah(surah)}
                      className="w-full flex items-center justify-between p-4 hover:bg-emerald-50 transition-colors relative"
                    >
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ml-4 ${lastRead?.type === 'surah' && lastRead.id === surah.id ? 'bg-emerald-600 text-white shadow-md' : 'bg-emerald-100 text-emerald-800'}`}>
                          {surah.id}
                        </div>
                        <div className="text-right">
                          <h3 className="font-bold text-lg text-stone-800 flex items-center">
                              {surah.name_arabic}
                          </h3>
                          <p className="text-xs text-stone-500">{surah.name_simple}</p>
                        </div>
                      </div>
                      <div className="text-left flex flex-col items-end">
                        <span className="text-xs text-stone-400 px-2 py-1 bg-stone-100 rounded-md mb-1">
                            {surah.verses_count} آية
                        </span>
                        <span className="text-[10px] text-stone-400">
                            {surah.revelation_place === 'makkah' ? 'مكية' : 'مدنية'}
                        </span>
                      </div>
                    </button>
                  ))
              ) : (
                  // Juz List
                  Array.from({ length: 30 }, (_, i) => i + 1).map((juzId) => (
                    <button
                        key={juzId}
                        onClick={() => openJuz(juzId)}
                        className="w-full flex items-center justify-between p-4 hover:bg-emerald-50 transition-colors"
                    >
                        <div className="flex items-center">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ml-4 ${lastRead?.type === 'juz' && lastRead.id === juzId ? 'bg-emerald-600 text-white shadow-md' : 'bg-emerald-100 text-emerald-800'}`}>
                                {juzId}
                            </div>
                            <h3 className="font-bold text-lg text-stone-800">
                                الجزء {juzId}
                            </h3>
                        </div>
                        <ChevronLeft className="text-stone-300" size={20} />
                    </button>
                  ))
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- RENDER DETAIL ---
  return (
    <div className="h-full flex flex-col bg-[#fffbf2]"> {/* Paper color */}
      {/* Header */}
      <div className="bg-white shadow-sm p-2 flex items-center justify-between sticky top-0 z-20 h-16">
        <button onClick={closeReader} className="p-2 text-stone-600 hover:bg-stone-100 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <div className="text-center">
           <h2 className="font-bold text-lg text-stone-800">{currentContext?.name}</h2>
           {currentContext?.type === 'surah' && (
             <p className="text-[10px] text-stone-500">
                {verses.length > 0 && verses[0].juz_number ? `الجزء ${verses[0].juz_number}` : ''}
             </p>
           )}
        </div>
        <div className="flex items-center space-x-1 space-x-reverse">
           <button 
             onClick={() => setFontSize(p => Math.min(p + 2, 50))} 
             className="p-2 text-stone-600 hover:bg-stone-100 rounded-full"
           >
             <ZoomIn size={20} />
           </button>
           <button 
             onClick={() => setFontSize(p => Math.max(p - 2, 16))} 
             className="p-2 text-stone-600 hover:bg-stone-100 rounded-full"
           >
             <ZoomOut size={20} />
           </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 pb-24 scroll-smooth">
        {loading ? (
            <div className="flex flex-col items-center justify-center h-full">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600 mb-4"></div>
                <p className="text-stone-500">جاري تحميل الآيات...</p>
            </div>
        ) : (
            <div className="max-w-2xl mx-auto">
                <div 
                    className="font-quran-text text-justify leading-[2.5] text-stone-800 px-2"
                    style={{ fontSize: `${fontSize}px` }}
                    dir="rtl"
                >
                    {verses.map((ayah, index) => {
                        const prevAyah = verses[index - 1];
                        
                        // Check for new Surah
                        const isNewSurah = !prevAyah || (ayah.chapter_id !== prevAyah.chapter_id);
                        
                        // Check for new Hizb (if metadata exists)
                        const isNewHizb = prevAyah && ayah.hizb_number && prevAyah.hizb_number !== ayah.hizb_number;
                        const isNewJuz = prevAyah && ayah.juz_number && prevAyah.juz_number !== ayah.juz_number;

                        return (
                            <React.Fragment key={ayah.id}>
                                {/* Surah Header */}
                                {isNewSurah && (
                                    <div className="w-full my-8 first:mt-2">
                                        <div className="relative flex items-center justify-center py-4 bg-[#f4ebd0] border-y-2 border-[#dabb83] rounded-lg">
                                             <div className="absolute inset-x-0 h-px bg-[#dabb83] top-1/2 -z-10 mx-10 opacity-50"></div>
                                             <h3 className="font-quran text-2xl text-[#8e6a2f] bg-[#f4ebd0] px-6">
                                                سورة {getSurahName(ayah.chapter_id)}
                                             </h3>
                                        </div>
                                        {/* Basmala (Except Surah 1 & 9) */}
                                        {ayah.chapter_id !== 1 && ayah.chapter_id !== 9 && (
                                            <div className="text-center mt-6 mb-4 font-quran text-2xl text-stone-700">
                                                بِسْمِ اللَّـهِ الرَّحْمَـٰنِ الرَّحِيمِ
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Hizb/Juz Marker */}
                                {(isNewHizb || isNewJuz) && (
                                    <div className="inline-block w-full text-center my-4">
                                        <span className="inline-flex items-center justify-center px-3 py-1 bg-stone-100 border border-stone-300 rounded-full text-xs font-sans text-stone-500 mx-auto">
                                            {isNewJuz && <span className="mx-1">الجزء {ayah.juz_number}</span>}
                                            {isNewJuz && isNewHizb && <span>|</span>}
                                            {isNewHizb && <span className="mx-1">الحزب {ayah.hizb_number}</span>}
                                        </span>
                                    </div>
                                )}

                                {/* Verse Text */}
                                <span className={isNewSurah && ayah.chapter_id === 1 ? "block text-center" : ""}>
                                    {ayah.text_uthmani} 
                                    <span className="inline-flex items-center justify-center mx-1 w-8 h-8 text-[0.6em] border border-stone-300 rounded-full align-middle text-emerald-700 font-sans number-font">
                                        {ayah.verse_key.split(':')[1]}
                                    </span>
                                </span>
                            </React.Fragment>
                        );
                    })}
                </div>
                
                <div className="mt-12 mb-8 text-center">
                    <p className="text-stone-400 text-sm">صدق الله العظيم</p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default QuranView;
