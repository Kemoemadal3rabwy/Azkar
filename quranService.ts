import { QuranChapterResponse, QuranVersesResponse } from '../types';

const BASE_URL = 'https://api.quran.com/api/v4';

export const fetchChapters = async (): Promise<QuranChapterResponse> => {
  try {
    const response = await fetch(`${BASE_URL}/chapters?language=ar`);
    if (!response.ok) throw new Error('Failed to fetch chapters');
    return await response.json();
  } catch (error) {
    console.error('Error fetching chapters:', error);
    throw error;
  }
};

// Using the general verses endpoint to get metadata (hizb_number, juz_number)
// We request a high per_page to try and get all verses in one go for simplicity
const FIELDS = 'text_uthmani,juz_number,hizb_number,chapter_id';

export const fetchVersesByChapter = async (chapterId: number): Promise<QuranVersesResponse> => {
  try {
    // Requesting up to 300 verses covers the longest Surah (Al-Baqarah: 286)
    const response = await fetch(`${BASE_URL}/verses/by_chapter/${chapterId}?fields=${FIELDS}&per_page=300`);
    if (!response.ok) throw new Error('Failed to fetch verses');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching verses for chapter ${chapterId}:`, error);
    throw error;
  }
};

export const fetchVersesByJuz = async (juzId: number): Promise<QuranVersesResponse> => {
  try {
    // Requesting a high number. Note: If the API paginates strictly, this might need a loop.
    // However, for a simple client-side app, we attempt to get the bulk. 
    // Juz 30 has many verses, so we set a high limit.
    const response = await fetch(`${BASE_URL}/verses/by_juz/${juzId}?fields=${FIELDS}&per_page=1000`);
    if (!response.ok) throw new Error('Failed to fetch verses');
    return await response.json();
  } catch (error) {
    console.error(`Error fetching verses for juz ${juzId}:`, error);
    throw error;
  }
};
