<div align="center">
  <img src="./assets/circle-banner.svg" alt="Circle Banner" width="100%" />
  <br /><br />
  <p>
    <a href="#features"><img src="https://img.shields.io/badge/E2EE-v5%20(ECDH%20%2B%20ECDSA%20%2B%20AES--256--GCM)-3B82F6?style=for-the-badge" alt="E2EE v5" /></a>
    <a href="#pwa--offline"><img src="https://img.shields.io/badge/PWA-Ready%20(v9.1)-10B981?style=for-the-badge" alt="PWA Ready" /></a>
    <a href="#youth-safety--moderation"><img src="https://img.shields.io/badge/Youth%20Safety-Under--18%20Protected-F59E0B?style=for-the-badge" alt="Youth Safety" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-8B5CF6?style=for-the-badge" alt="MIT License" /></a>
  </p>
</div>

**Circle** is a zero-build, single-file Progressive Web App (PWA) for private, real-time messaging—featuring **v5 End-to-End Encryption**, **Under-18 Youth Safety moderation**, **Calculator Disguise**, **Markdown notes**, **Decision Wheel**, **Focus Timer**, **Snaps**, **Voice Notes**, and **Interactive Demo Mode**.

---

## Key Features

### Security & Encryption (E2EE v5)
- **Zero-Config Cryptography**: Client-side **ECDH P-256** key exchange, **ECDSA P-256** message signatures, **HKDF-SHA-512** per-message key derivation, and **64-byte padded AES-256-GCM**.
- **Replay & Tamper Guard (`v5`)**: Monotonic per-chat sequence numbers (`seq`) detect out-of-order or replayed encrypted payloads.
- **Safety Number QR Verification**: Verify 60-digit safety numbers visually via scannable QR codes right inside **Chat Settings**.
- **Encrypted Chat Backups (`.circlebak`)**: Export and decrypt local chat archives using **PBKDF2 (600,000 iterations) + AES-256-GCM**.
- **XSS Sanitization**: Rich Markdown and HTML outputs are sanitized with **DOMPurify**.
- **Calculator Disguise & Auto-Lock**: Launch directly into an offline scientific calculator (`./#calc`), set an inactivity auto-lock timer, or trigger instant Panic Lock with `Ctrl+Shift+L` (`Cmd+Shift+L`).

### Youth Safety & Content Moderation
- **Under-18 Protections**: Accounts under 18 automatically receive **Private Profile** lock and are blocked from public Rooms and Spaces at both the UI and Firebase Security Rules (`database.rules.json`) levels.
- **All-Chat Censorship**: Strict profanity, NSFW, harassment, and shortened-link filtering across DMs, groups, rooms, and spaces (for both incoming and outgoing messages).

### Messaging, Media & Collaboration
- **Rich Tools**: Polls, Checklists (`/todo`), Countdown Timers (`/timer`), Focus/Pomodoro Sessions (`/focus`), Decision Wheel (`/wheel`), Markdown Notes (`/md`), Code Snippets (`/code`), Split Expenses (`/split`), Sketchpad (`/sketch`), Tic-Tac-Toe (`/ttt`), View-Once Snaps (`/snap`), Voice Notes, and Confetti (`/confetti`).
- **Quick Replies & Share QR**: Customizable one-tap quick-reply chips bar and scannable room/profile invite QR codes (`/qr`).
- **Device Permissions Manager**: Manage Microphone, Camera, Speaker output selection/testing, and Notifications in **Settings → Privacy**.

### Mobile & PWA Experience
- Instant app startup with no splash-screen delay, `100dvh` keyboard-safe layout, iOS safe-area insets, zero tap-delay controls, and left-edge swipe gestures for the sidebar.
- Offline shell caching and CDN asset caching via `sw.js` (`circle-pwa-v9.1`).

---

## Repository Structure

```text
.
├── index.html             # Complete single-file Circle PWA (HTML/CSS/JS)
├── manifest.json          # Web App Manifest (icons, shortcuts, standalone display)
├── sw.js                  # Service Worker (offline shell, CDN caching, push notifications)
├── database.rules.json    # Firebase Realtime Database security & Under-18 rules
├── icon-192.png           # PWA app icon (192x192)
├── icon-512.png           # PWA app icon (512x512)
├── assets/
│   ├── circle-banner.svg  # Project hero banner
│   ├── icon-192.png       # Documentation icon copy
│   └── icon-512.png       # Documentation icon copy
├── .gitignore
├── LICENSE
└── README.md
```

---

## Quick Start & Deployment

### 1. Local Preview / Interactive Demo Mode
No build step or bundler is required. Serve the root directory with any static HTTP server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Open `http://localhost:8080` and click **Try Interactive Demo** to explore all features immediately without a Firebase backend.

### 2. Deploy to GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** (`main` / `/ (root)`).
4. Your PWA will be live over HTTPS (required for Web Crypto E2EE, Service Worker, and Camera/Mic permissions).

### 3. Firebase Realtime Database Rules
If connecting your own Firebase project, deploy `database.rules.json` via the Firebase CLI:

```bash
firebase deploy --only database
```

---

## Useful Slash Commands

| Command | Action |
| --- | --- |
| `/md` | Open the DOMPurify-sanitized Markdown note composer |
| `/wheel` | Spin an interactive Decision Wheel and post the winner |
| `/focus [mins]` | Start a shared Focus / Pomodoro timer card (default 25 min) |
| `/qr` | Generate a scannable QR code for the active chat or profile |
| `/confetti` | Launch celebration confetti |
| `/gif <query>` | Search and send a GIF |
| `/poll`, `/todo`, `/timer` | Create polls, checklists, or countdowns |
| `/burn`, `/shrug` | Configure self-destruct timers or insert `¯\_(ツ)_/¯` |

---

## License

Released under the [MIT License](./LICENSE).
