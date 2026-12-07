<p align="center">
  <img src="public/logo/listenup-logo-with-tagline.png" alt="ListenUp" width="420">
</p>

# ListenUp

A mobile-friendly web app that helps college students get through assigned reading.
Paste text or upload a PDF, then hear it in short parts, turn it into a 2 to 3 minute
two-host podcast, and practice with a quiz, a Term Hunt game and an explain-it-back check.

Built for MND 413 Emerging Media Platforms.

## What is in this repo
- `public/index.html` the whole app (one file, logos included)
- `public/logo/` logo files (SVG and PNG)
- `api/chat.js` server function that calls the Claude API (summaries, quizzes, podcast scripts)
- `api/tts.js` server function that calls Google Cloud Text-to-Speech (optional AI voices)

## Deploy (GitHub + Vercel)
GitHub stores the code. Vercel runs it, because the AI features need the server functions in `api/`.
GitHub Pages alone only serves static files, so the quiz, podcast and AI voices would not work there.

1. Push this repo to GitHub.
2. On vercel.com, sign in with GitHub, choose Add New > Project, import this repo and
   leave Framework Preset as "Other". Click Deploy.
3. In the Vercel project, open Settings > Environment Variables and add:
   - `ANTHROPIC_API_KEY` your Anthropic API key
   - `GOOGLE_TTS_KEY` your Google Cloud Text-to-Speech API key (only for AI voices)
   - `ACCESS_CODE` a password for your testers
   - optional: `GV_FEMALE` and `GV_MALE` to change the Google voice names
4. Redeploy so the variables take effect, then open your Vercel link.
5. In the app, set Voice engine to "AI voices" and enter your access code.

Never put API keys in this repo. Keep them only in Vercel's Environment Variables.

## Notes
- Without the server, the app still reads text aloud using the browser's Google voices (Chrome).
- The reading text you add is sent to an AI service to make summaries and quizzes.
