# Sahayak — Family Scam Protection

Sahayak is a warm, simple web app that helps families in India detect scams, learn to stay safe, and share awareness — together.

---

## The Problem

AI-powered scams are targeting non-tech-savvy Indians at their most vulnerable moments. Elderly parents receive fake bank calls. Students get cloned-voice WhatsApp messages from "family" asking for urgent money. Job seekers hand over savings for fake offers. The victims are real people, the losses are real money, and the fear is real.

Most scam-detection tools are built for tech-savvy users — cold, corporate, overwhelming. That's not who Sahayak is for.

## Who It's For

- Elderly parents and grandparents who just got their first smartphone
- First-time smartphone users who don't know what a "link" really is
- Students and job seekers targeted by fake recruitment scams
- Their children and grandchildren who want to help, but don't know where to start

Sahayak is designed so that a son or daughter can comfortably show it to their parents — no tech jargon, no small text, no confusion.

## Two Modes, Two Vibes

Sahayak has two completely different visual experiences sharing the same backend:

**Elder Mode** — Warm cream backgrounds, coral buttons, craft-kit cards with sticker shadows and washi-tape accents. Designed for non-tech-savvy users who need big buttons, simple language, and zero confusion. This is the default mode.

**Explorer Mode** — A sleek dark theme with neon accents, glassmorphism cards, animated gradient blobs, and a Gen Z professional aesthetic. Designed for younger family members who want to learn about scams, test their knowledge, earn badges, and share safety tips with their loved ones.

Switch between modes instantly with the pill toggle at the top of the screen. The entire page transitions smoothly between themes.

## What Sahayak Does

**Elder Mode** — A simple, big-button scam checker. Paste a suspicious message, tap one button, and get a plain-English verdict: SCAM, SUSPICIOUS, CAUTION, or SAFE. Along with a trust score, a simple explanation, a script they can say back, and direct links to call 1930 or file a complaint online.

**Explorer Mode** — A learning hub for the whole family. Flip myth-buster cards, take a fun quiz, learn about scam types, earn badges, and share safety tips on WhatsApp.

## Key Features

- **Magnifying Glass Widget** — A floating button at the bottom of every screen. One tap and you're checking for scams instantly.
- **AI Scam Analysis** — Paste any message and Sahayak analyzes it using AI, returning a verdict, trust score, plain-English explanation, and a reply script.
- **Weighted Keyword Fallback** — If the AI is unavailable, the app uses a sophisticated keyword-based checker with weighted scoring across 13 categories.
- **Trust Score & Risk Level** — A visual progress bar showing how safe or risky the message is, plus a risk level indicator (HIGH / MEDIUM-HIGH / MEDIUM / LOW RISK).
- **Reply Script** — A ready-made sentence the user can say back to a scammer, copy with one tap.
- **1930 Helpline** — Direct button to call India's 24/7 National Cyber Crime Helpline.
- **Detailed Complaint Guide** — A step-by-step 5-step guide with print support, covering everything from calling 1930 to collecting evidence.
- **Trending Scam Alerts** — Rotating alert cards showing current scam trends, with one-tap checking.
- **Myth Busters** — 16 flip cards busting common scam myths. Tap to reveal the truth.
- **Scam Quiz** — 8 fun questions testing whether you can spot a scam (mix of real and fake scenarios). Earn badges.
- **Badge Rewards** — From "Scam Learner" to the ultimate "Shaktimaan" badge. Gamified learning with harder thresholds.
- **Shareable Alert Cards** — Pre-written WhatsApp messages about common scams. Locked until a scam is detected, then unlocked for sharing.
- **Family Shield Settings** — Simplified mode for bigger buttons and text, voice readout of verdicts, and a trusted contact saved for quick SMS alerts.
- **Scam of the Day** — A small card on the Elder home screen with a fresh alert about current scam trends.

## How the AI Works

Sahayak uses one Gemini API call per analysis. The message you paste is sent to a Cloud Run proxy server, which forwards it to the Gemini API with a carefully crafted prompt asking for a structured scam analysis in simple language.

**For users without internet:** Sahayak has a built-in keyword-based fallback that checks for scam indicators across 13 weighted categories. It won't be as smart as the AI, but it works offline — and that matters when someone urgently needs to check a message.

No user API key is needed. No signup. No login. Open the app and use it.

## How to Test

1. Open `index.html` in any browser (or deploy to GitHub Pages).
2. Try the quick-fill pills and tap "Check for Scam".
3. Or tap "Try an example" to see a pre-loaded scam message.
4. Switch to Explorer Mode using the toggle at the top — notice the complete visual transformation.
5. Flip myth cards, take the quiz, check badges, share alert cards.
6. Open Family Shield (gear icon) to try Simplified Mode or Voice Readout.
7. Check the trending alert cards on both modes.

Everything works on the first load — no installation, no account, no configuration.

## Limitations

- **Internet is needed for AI analysis.** The keyword fallback works offline but is basic.
- **No real-time call monitoring.** Sahayak checks messages you paste — it can't listen to live calls.
- **Keyword fallback is simple.** It catches obvious red flags but may miss sophisticated scams.
- **No backend database.** All preferences, badges, and progress are saved in your browser's localStorage.

## The Design Story

When we started building Sahayak, we could have made it look like any other tech product: dark mode, neon accents, "AI-powered" banners, small fonts.

Instead, we chose **two distinct aesthetics**:

**Elder Mode** uses the aesthetic of a handmade family safety kit — warm cream backgrounds, white cards with soft shadows, coral-red for danger, teal-green for safe. Rounded corners that feel friendly. Sticker-like elements. A scrapbook warmth that makes you think of something your grandmother might keep on her kitchen table.

**Explorer Mode** goes completely the other direction — deep space black backgrounds, neon purple and blue accents, glassmorphism cards with blur effects, animated gradient blobs, and a modern typography feel. It looks like a premium fintech app designed for Gen Z professionals.

The reason is simple: **this is a tool for the whole family.** The 70-year-old parent and the 25-year-old child use the same app, but they need completely different experiences. Elder Mode feels like a helpful neighbour. Explorer Mode feels like a sleek learning platform. Both share the same backend, the same scam detection, and the same mission — but they speak different visual languages.

That's why every feature was built with one question in mind: *Would I be comfortable showing this to my own parents? And would my siblings actually want to use it?*

## Tech Stack

- **Frontend:** Single `index.html` with inline CSS and vanilla JavaScript. No frameworks, no build step, no dependencies. Works offline.
- **Backend:** `server.js` — a minimal Express proxy for the Gemini API.
- **Deploy:** GitHub Pages for the frontend, Google Cloud Run for the API proxy.

## License

Sahayak is open source. Use it, share it, improve it — and help one more family stay safe.

## What Sahayak Does

Sahayak has two modes:

**Elder Mode** — A simple, big-button scam checker. Paste a suspicious message, tap one button, and get a plain-English verdict: SCAM, SUSPICIOUS, or SAFE. Along with a trust score, a simple explanation, a script they can say back, and direct links to call 1930 or file a complaint online.

**Explorer Mode** — A learning hub for the whole family. Flip myth-buster cards, take a fun quiz, learn about scam types, earn badges, and share safety tips on WhatsApp.

## Key Features

- **Magnifying Glass Widget** — A floating button at the bottom of every screen. One tap and you're checking for scams instantly.
- **AI Scam Analysis** — Paste any message and Sahayak analyzes it using AI, returning a verdict, trust score, plain-English explanation, and a reply script.
- **Trust Score** — A visual progress bar showing how safe or risky the message is.
- **Reply Script** — A ready-made sentence the user can say back to a scammer, copy with one tap.
- **1930 Helpline** — Direct button to call India's 24/7 National Cyber Crime Helpline.
- **Complaint Guide** — A step-by-step guide in simple language to help anyone file a cybercrime complaint.
- **Myth Busters** — 8 flip cards busting common scam myths. Tap to reveal the truth.
- **Scam Quiz** — 5 fun questions testing whether you can spot a scam. Earn badges.
- **Badge Rewards** — From "Scam Learner" to the ultimate "Shaktimaan" badge. Gamified learning that makes families want to come back.
- **Shareable Alert Cards** — Pre-written WhatsApp messages about common scams. Customize the text, pick a theme, share with one tap.
- **Family Shield Settings** — Simplified mode for bigger buttons and text, voice readout of verdicts, and a trusted contact saved for quick SMS alerts.
- **Scam of the Day** — A small card on the Elder home screen with a fresh alert about current scam trends.

## How the AI Works

Sahayak uses one Gemini API call per analysis. The message you paste is sent to a Cloud Run proxy server, which forwards it to the Gemini API with a carefully crafted prompt asking for a structured scam analysis in simple language.

**For users without internet:** Sahayak has a built-in keyword-based fallback that checks for scam indicators like "OTP", "PIN", "urgent", "click link", and more. It won't be as smart as the AI, but it works offline — and that matters when someone urgently needs to check a message.

No user API key is needed. No signup. No login. Open the app and use it.

## How to Test

1. Open `index.html` in any browser (or deploy to GitHub Pages).
2. Try the quick-fill pills ("Fake Bank Call", "Police Scam", "Job Offer") and tap "Check for Scam".
3. Or tap "Try an example" to see a pre-loaded scam message.
4. Switch to Explorer Mode using the toggle at the top.
5. Flip myth cards, take the quiz, check badges, share alert cards.
6. Open Family Shield (gear icon) to try Simplified Mode or Voice Readout.

Everything works on the first load — no installation, no account, no configuration.

## Limitations

- **Internet is needed for AI analysis.** The keyword fallback works offline but is basic.
- **No real-time call monitoring.** Sahayak checks messages you paste — it can't listen to live calls.
- **Keyword fallback is simple.** It catches obvious red flags but may miss sophisticated scams.
- **4 quick-fill scenarios** are pre-loaded. Try "Try an example" for more.
- **No backend database.** All preferences, badges, and progress are saved in your browser's localStorage.

## The Design Story

When we started building Sahayak, we could have made it look like any other tech product: dark mode, neon accents, "AI-powered" banners, small fonts.

Instead, we chose the aesthetic of a **handmade family safety kit**. Warm cream backgrounds. White cards with soft shadows. Wasabi-green for safe, coral-red for danger. Rounded corners that feel friendly. Sticker-like elements. A scrapbook warmth that makes you think of something your grandmother might keep on her kitchen table.

The reason is simple: **this is a tool your son gives to your parents.** It needs to feel safe, familiar, and approachable — not like something from a Silicon Valley startup. When a 70-year-old opens Sahayak, they should feel like they're asking a helpful neighbour, not interrogating a machine.

That's why every feature was built with one question in mind: *Would I be comfortable showing this to my own parents?*

## Tech Stack

- **Frontend:** Single `index.html` with inline CSS and vanilla JavaScript. No frameworks, no build step, no dependencies. Works offline.
- **Backend:** `server.js` — a minimal Express proxy for the Gemini API.
- **Deploy:** GitHub Pages for the frontend, Google Cloud Run for the API proxy.

## License

Sahayak is open source. Use it, share it, improve it — and help one more family stay safe.
