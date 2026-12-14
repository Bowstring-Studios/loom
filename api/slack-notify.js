const CHANNEL_ID = 'C0CL7PP7V26'; // #kantata_mavenlink_project

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const token = process.env.SLACK_BOT_TOKEN;
  if (!token) {
    res.status(500).json({ error: 'Slack is not configured' });
    return;
  }

  const text = typeof req.body?.text === 'string' ? req.body.text.slice(0, 3000) : '';
  if (!text.trim()) {
    res.status(400).json({ error: 'Missing text' });
    return;
  }

  const slackRes = await fetch('https://slack.com/api/chat.postMessage', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ channel: CHANNEL_ID, text }),
  });
  const slackJson = await slackRes.json();

  if (!slackJson.ok) {
    res.status(502).json({ error: slackJson.error || 'Slack API error' });
    return;
  }

  res.status(200).json({ ok: true, ts: slackJson.ts });
};
