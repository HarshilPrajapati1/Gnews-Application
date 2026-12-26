const GNEWS_API_BASE = 'https://gnews.io/api/v4';

module.exports = async function handler(req, res) {
  const apiKey = process.env.GNEWS_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GNews API key is not configured on the server.' });
  }

  const { category, lang, q, max, endpoint } = req.query;
  const apiEndpoint = q ? 'search' : endpoint === 'search' ? 'search' : 'top-headlines';
  const params = new URLSearchParams({ apikey: apiKey });

  if (q) params.set('q', q);
  if (category) params.set('category', category);
  if (lang) params.set('lang', lang);
  if (max) params.set('max', max);

  try {
    const response = await fetch(`${GNEWS_API_BASE}/${apiEndpoint}?${params}`);
    const data = await response.json();

    if (!response.ok) {
      const message = Array.isArray(data.errors) ? data.errors.join(', ') : 'GNews request failed.';
      return res.status(response.status).json({ error: message });
    }

    return res.status(200).json(data);
  } catch (error) {
    console.error('GNews proxy request failed', error);
    return res.status(502).json({ error: 'Could not reach GNews API.' });
  }
};