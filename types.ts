export interface Dhikr {
  id: number;
  category: 'morning' | 'evening' | 'sleep' | 'random' | 'deceased' | 'study' | 'travel' | 'food' | 'mosque' | 'home';
  text: string;
  count: number;
  reference?: string;
  reward?: string;
}

export interface Surah {
  id: number;
  name_simple: string;
  name_arabic: string;
  verses_count: number;
  revelation_place: string;
}

export interface Ayah {
  id: number;
  verse_key: string;
  text_uthmani: string;
  juz_number?: number;
  hizb_number?: number;
  chapter_id?: number;
}

export enum ViewState {
  HOME = 'HOME',
  ADHKAR = 'ADHKAR',
  QURAN = 'QURAN',
  TASBIH = 'TASBIH'
}

export interface QuranChapterResponse {
  chapters: Surah[];
}

export interface QuranVersesResponse {
  verses: Ayah[];
  pagination?: {
      per_page: number;
      current_page: number;
      next_page: number | null;
      total_pages: number;
      total_records: number;
  }
}