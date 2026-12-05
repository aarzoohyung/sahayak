// Sahayak server: serves index.html and proxies scam analysis to Gemini.
// Requires Node 18+ (uses built-in fetch). Run: node server.js
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json({ limit: '10kb' }));

// Allow the GitHub Pages frontend to call this Cloud Run service
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.static(path.join(__dirname)));

const MODEL = 'gemini-2.0-flash';

app.post('/api/analyze', async (req, res) => {
  try {
    const message = String((req.body && req.body.message) || '').slice(0, 2000);
    if (!message) return res.status(400).json({ error: true, message: 'No message' });

    const prompt = `You are Sahayak, a friendly scam detector for non-tech-savvy Indians. Analyze this message: "${message}". Return ONLY valid JSON (no markdown, no code blocks): {"verdict":"SCAM" or "SUSPICIOUS" or "SAFE","trustScore":0-100,"scamType":"Fake Bank Call" or "Police Impersonation" or "Job Fraud" or "KYC Fraud" or "Courier Scam" or "Investment Fraud" or "Phishing Link" or "AI Voice Cloning" or "Impersonation" or "OTP Fraud","explanation":"Simple English, max 80 words. Talk like a helpful neighbour. No jargon.","replyScript":"One line the user can say back. Bold and direct.","redFlags":["2-3 short phrases"]} Rules: say 'scammer' not 'bad actor'. Say 'share' not 'disclose'. When unsure, say SUSPICIOUS.`;

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      }
    );
    if (!geminiRes.ok) throw new Error('Gemini HTTP ' + geminiRes.status);

    const data = await geminiRes.json();
    if (!data.candidates || !data.candidates[0]) throw new Error('No candidates in Gemini response');

    const raw = data.candidates[0].content.parts[0].text || '';
    const cleaned = raw.replace(/```json|```/g, '').trim();
    const json = JSON.parse(cleaned);
    res.json(json);
  } catch (err) {
    console.error('Analysis error:', err.message);
    res.status(500).json({ error: true, message: 'Analysis failed' });
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Sahayak server running on port ${PORT}`));
