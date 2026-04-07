# Planner

I spent a long time looking for a convenient planner and never found anything that fully worked for me — so I built my own. No clutter, no sign-ups, no subscriptions. Just open and start working.

---

## The Idea

The foundation is a four-list system. Everything new lands in **Master**, from there you distribute tasks across the week and day. Each day you look only at **Daily** and stay focused.

```
Master  →  Monthly  →  Weekly  →  Daily
```

- **Master** — the big bucket. Dump everything here: ideas, things you want to do someday
- **Monthly** — at the start of the month, pick from Master what you'll realistically do this month
- **Weekly** — on Sunday evening, choose from Monthly what you'll tackle this week
- **Daily** — in the morning, pick 3–5 tasks for today. Just those. Don't look at the other lists

---

## Features

**Core:**
- Add a task → it's automatically saved to Master
- `→` button on each task — send it to Monthly / Weekly / Daily
- Mark done in one list — it gets crossed out everywhere it appears
- Drag & drop — reorder tasks however you like

**Task details** (click the title to expand):
- Notes
- Deadline date — shows "Today", "Tomorrow", "Overdue by 2d"
- Tags with color picker

**Tags:**
- Create any tags — #work, #health, #home
- Click a tag in the top bar — filters all four lists at once

**Appearance:**
- Dark and light theme, toggle in the top-right corner
- On mobile — tabs; on desktop — four columns side by side
- Installable on Android as a native-like app (PWA)
- Works offline after the first load

---

## Deploying to Firebase

### 1. Create a Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. **Add project** → give it a name → Continue (you can disable analytics)
3. After creation you'll land in the project console

### 2. Enable Google Authentication

1. Left sidebar: **Authentication** → **Get started**
2. **Sign-in method** tab → **Google** → Enable → **Save**

### 3. Create a Firestore database

1. Left sidebar: **Firestore Database** → **Create database**
2. Choose **Start in production mode** → select a region → **Enable**
3. After creation go to the **Rules** tab and paste:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{userId}/{document=**} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
       }
     }
   }
   ```
4. Click **Publish**

### 4. Get your Firebase keys

1. Left sidebar: **Project settings** (gear icon) → **General** tab
2. Scroll down to **Your apps** → **Add app** → **Web** (`</>`)
3. Give the app a name → **Register app**
4. Copy the `firebaseConfig` object — you'll need it in the next step

### 5. Configure the app locally

```bash
cp firebase-config.example.js public/firebase-config.js
```

Open `public/firebase-config.js` and replace the values with your keys from step 4:

```js
window.FIREBASE_CONFIG = {
  apiKey:            "your-api-key",
  authDomain:        "your-project.firebaseapp.com",
  projectId:         "your-project-id",
  storageBucket:     "your-project.firebasestorage.app",
  messagingSenderId: "your-sender-id",
  appId:             "your-app-id",
};
```

> `firebase-config.js` is listed in `.gitignore` — your keys will never end up in git.

### 6. Install Firebase CLI and deploy

```bash
# Install Firebase CLI (requires Node.js 18+)
npm install -g firebase-tools

# Log in
firebase login

# Link to your project
firebase use --add
# Select your project from the list, give it an alias (e.g.: default)

# Deploy
firebase deploy
```

After deploying, Firebase will print a URL like `https://your-project.web.app` — that's your live app.

---

## Install on Android

1. Open the site in **Chrome** on your phone
2. Menu `⋮` → **"Add to Home screen"**
3. Done — it opens like a regular app, without the address bar

---

## Run locally

Just open `index.html` in a browser. Nothing else needed.

For PWA features (offline, installation) you need HTTPS — deploy to **Firebase Hosting**, **GitHub Pages**, or **Netlify**, all free.

```bash
# GitHub Pages
git remote add origin https://github.com/YOUR_USERNAME/planner.git
git push -u origin main
# then Settings → Pages → Branch: main
```

---

## Technical

A single HTML file. No frameworks, no build step, no dependencies. CSS and JS are inline. Sync via Firebase Firestore — real-time data across all devices.

```
public/
  index.html              ← the entire app
  manifest.json           ← lets Chrome install it as an app
  sw.js                   ← offline support
  icon.svg                ← app icon
  firebase-config.js      ← your Firebase keys (not in git!)
firebase-config.example.js  ← config template
firebase.json               ← hosting configuration
```

---

Built for myself, but if it works for you too — enjoy.
