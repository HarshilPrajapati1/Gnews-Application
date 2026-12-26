import axios from 'axios';
import { NEWS_API_URL } from '../config';

async function request(path, params = {}) {
  try {
    const res = await axios.get(NEWS_API_URL, {
      params: { ...params, endpoint: path.slice(1) },
    });
    return res.data;
  } catch (err) {
    console.error('GNews API request failed', err);
    throw err;
  }
}

export async function getTopHeadlines(category = 'general', lang = 'en', max = 20) {
  const data = await request('/top-headlines', { category, lang, max });
  return data.articles || [];
}

export async function search(query, lang = 'en', max = 20) {
  const data = await request('/search', { q: query, lang, max });
  return data.articles || [];
}
