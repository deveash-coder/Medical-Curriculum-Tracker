const REDIS_KEY = 'sem1_curriculum_tracker_v1';

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ''), token };
}

export default async function handler(req, res) {
  const cfg = getRedisConfig();
  if (!cfg) {
    return res.status(500).json({ error: 'Missing UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN' });
  }

  try {
    if (req.method === 'GET') {
      const r = await fetch(`${cfg.url}/get/${REDIS_KEY}`, {
        headers: { Authorization: `Bearer ${cfg.token}` }
      });
      const data = await r.json();
      if (!data || data.result == null) {
        return res.status(200).json({ updatedAt: 0 });
      }
      const parsed = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
      return res.status(200).json(parsed);
    }

    if (req.method === 'POST') {
      const bodyStr = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
      const r = await fetch(`${cfg.url}/set/${REDIS_KEY}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cfg.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bodyStr)
      });
      if (!r.ok) {
        return res.status(502).json({ error: 'Failed to save to Redis' });
      }
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Sync error' });
  }
}
