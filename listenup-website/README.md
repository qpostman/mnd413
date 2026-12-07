<p align="center">
  <img src="docs/logo/listenup-logo-with-tagline.png" alt="ListenUp: Hear it. Understand it. Check it." width="440">
</p>

# ListenUp

A mobile-friendly web app that helps college students get through assigned reading.
Paste text or upload a PDF, hear it in short parts, turn it into a 2 to 3 minute two-host podcast,
watch the hosts talk in Watch mode, then practice with a quiz, a Term Hunt game and an explain-it-back check.

Built for MND 413 Emerging Media Platforms.

## What is in this folder

| Path | What it is |
|---|---|
| `docs/index.html` | The whole website in one file (logos included) |
| `docs/config.js` | One line that tells the website where the AI server lives |
| `docs/logo/` | Logo files used by the site |
| `api/chat.js` | Server function for the AI features (summaries, quizzes, podcast scripts, chat) |
| `api/tts.js` | Server function for optional AI voices (Google Cloud Text-to-Speech) |
| `vercel.json` | Tells Vercel to serve the `docs` folder |
| `branding/` | Logos in every version plus preview images, for your presentation |

## How it fits together

- **GitHub** stores the code. **GitHub Pages** can show the website at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.
- GitHub Pages only serves files. The AI features (quiz, podcast, takeaways, chat and AI voices) need the
  two server functions in `api/`, so those run on **Vercel**, which is free to start.
- Two ways to finish, pick one:
  - **Option 1 (simplest):** use the Vercel link as your website. Everything works there.
  - **Option 2:** keep the website on GitHub Pages and point it at your Vercel server in `docs/config.js`.

## Step 1: Put the folder on GitHub

1. Make a free account at github.com and verify your email.
2. Click **+** then **New repository**. Name it `listenup`, choose **Public**, leave "Add a README" unchecked, then click **Create repository**.
3. Unzip this folder on your computer.
4. On your new repo page click **uploading an existing file**. Drag everything inside the unzipped folder into the window
   (the `docs`, `api` and `branding` folders plus the loose files), then click **Commit changes**.
   If folders will not drag in, use the command line instead:
   ```
   git init
   git add .
   git commit -m "ListenUp"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/listenup.git
   git push -u origin main
   ```

## Step 2: Turn on the website with GitHub Pages

1. In your repo click **Settings** then **Pages**.
2. Under **Build and deployment** set **Source** to **Deploy from a branch**.
3. Set **Branch** to `main` and the folder to `/docs`, then click **Save**.
4. Wait a minute or two. GitHub shows your address: `https://YOUR-USERNAME.github.io/listenup/`.
5. Open it. The intro, reading aloud with Google voices in Chrome, Watch mode, streaks, settings and the survey already work.
   The AI features need Step 3.

(GitHub Pages is free for public repos. For a private repo check GitHub's current plan rules.)

## Step 3: Turn on the AI features with Vercel

1. Go to vercel.com and sign up with your GitHub account.
2. Click **Add New** then **Project**, pick your `listenup` repo and leave the preset as **Other**. Click **Deploy**.
3. In the Vercel project open **Settings** then **Environment Variables** and add:

   | Name | What to put | Needed for |
   |---|---|---|
   | `ANTHROPIC_API_KEY` | Your Anthropic API key | Quiz, podcast, takeaways, chat, skim guide |
   | `ACCESS_CODE` | A password you choose | Stops strangers from using your credits |
   | `GOOGLE_TTS_KEY` | Your Google Cloud Text-to-Speech API key | AI voices (optional) |
   | `ALLOWED_ORIGIN` | `https://YOUR-USERNAME.github.io` | Optional, limits who can call your server |
   | `GV_FEMALE` and `GV_MALE` | Google voice names | Optional, defaults are Achernar and Achird |

4. Click **Redeploy** so the new variables take effect.
5. Open your Vercel link (for example `https://listenup-yourname.vercel.app`). This is **Option 1** and everything works.

### Option 2: keep the website on GitHub Pages

1. On GitHub open `docs/config.js` and click the pencil icon to edit.
2. Change the last line to your Vercel address:
   ```
   window.LISTENUP_API = "https://listenup-yourname.vercel.app";
   ```
3. Click **Commit changes**. After a minute your GitHub Pages site can use the AI features too.

## Using the AI features

- Open **Settings** (the gear) or the Listen tab and set **Voice engine** to AI voices only if you set up `GOOGLE_TTS_KEY`.
- When the app asks for an **access code**, enter the `ACCESS_CODE` you chose.
- Without a server the quiz, podcast and chat will show a message instead of working.

## Updating the site later

Open a file on GitHub, click the pencil icon, make your change and click **Commit changes**.
GitHub Pages and Vercel both update by themselves within a minute or two.

## Keep these safe

- Never put API keys in GitHub. They belong only in Vercel's Environment Variables.
- Keep an eye on usage in your Anthropic and Google Cloud accounts. Share the access code only with your testers.
- The reading text people add is sent to an AI service to make summaries and quizzes. Tell testers not to add anything private.
- Check each provider's current pricing and terms before you share the link widely.

## Troubleshooting

| Problem | Fix |
|---|---|
| Page is blank or shows a README on GitHub Pages | Check Settings > Pages is set to `main` and `/docs`, then wait a few minutes |
| Quiz or podcast says it needs the Claude connection | The server is not reachable. Check `docs/config.js`, the Vercel variables and that you redeployed |
| "bad access code" | Enter the same `ACCESS_CODE` you set in Vercel |
| No Google voices in the menus | Use Chrome on a computer or Android. Safari and iPhone do not include Google voices |
| Dictation button does nothing | Use Chrome or Edge and allow the microphone when asked |

## Credits

Statistics on the intro slides come from NAEP 2024 (NCES and NAGB), a research review of reading-compliance studies,
Burchfield and Sappington (2000) and the Faculty Survey of Student Engagement (2018). Check the original studies before you cite them.
