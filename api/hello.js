// Vercel serverless function: available at /api/hello
// The API key lives only on the server (process.env), never in the browser.
export default async function handler(req, res) {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API_KEY is not set' });
  }

  // In a real app you'd call a third-party API here, e.g.:
  // const r = await fetch('https://api.example.com/data', {
  //   headers: { Authorization: `Bearer ${apiKey}` },
  // });
  // const data = await r.json();
  // return res.status(200).json(data);

  // For the demo, prove the key was loaded without exposing it.
  res.status(200).json({
    message: 'Hello from a Vercel serverless function!',
    keyLoaded: true,
    keyPreview: apiKey.slice(0, 4) + '…',
    time: new Date().toISOString(),
  });
}
