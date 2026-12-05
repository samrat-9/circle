<div align="center">
  <img src="./assets/circle-banner.svg" alt="Circle — Private E2EE v5 Messaging PWA" width="100%" />
  <br /><br />
  <p>
    <a href="https://circle09.netlify.app"><img src="https://img.shields.io/badge/Launch%20Live%20App-circle09.netlify.app-0EA5E9?style=for-the-badge&logo=netlify&logoColor=white" alt="Launch Live App" /></a>
    <a href="https://circle09.netlify.app/#calc"><img src="https://img.shields.io/badge/Disguise%20Mode-%23calc-F59E0B?style=for-the-badge" alt="Calculator Disguise" /></a>
    <img src="https://img.shields.io/badge/E2EE-v5%20(ECDH%20%2B%20ECDSA%20%2B%20AES--256--GCM)-3B82F6?style=for-the-badge" alt="E2EE v5" />
    <img src="https://img.shields.io/badge/PWA-Ready%20(v9.1)-10B981?style=for-the-badge" alt="PWA Ready" />
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-8B5CF6?style=for-the-badge" alt="MIT License" /></a>
  </p>
</div>

**Circle** is a zero-build, single-file Progressive Web App (PWA) for private, real-time messaging—combining **v5 End-to-End Encryption**, **Under-18 Youth Safety moderation**, an offline **Calculator Disguise**, **Interactive Demo Mode**, and built-in collaboration tools.

**Live Website:** [https://circle09.netlify.app](https://circle09.netlify.app) · **Calculator Disguise:** [https://circle09.netlify.app/#calc](https://circle09.netlify.app/#calc)

---

## Try It Online

| Mode | Link | What It Does |
| --- | --- | --- |
| **Live App** | [circle09.netlify.app](https://circle09.netlify.app) | Open the full PWA, sign in, or click **Try Interactive Demo** with zero setup |
| **Calculator Disguise** | [circle09.netlify.app/#calc](https://circle09.netlify.app/#calc) | Launches directly into an offline scientific calculator (`Ctrl+Shift+L` / `Cmd+Shift+L` panic lock) |

---

## How Circle Works (Step by Step)

<div align="center">
  <img src="./assets/how-it-works.svg" alt="How Circle Works — Step-by-Step Architecture" width="100%" />
</div>

1. **Launch the PWA (`index.html` + `sw.js`)**  
   Open [circle09.netlify.app](https://circle09.netlify.app) in any modern browser. The service worker (`circle-pwa-v9.1` in `sw.js`) caches the single-file app shell and CDN assets so it starts instantly and works offline.
2. **Choose Demo Mode, Sign In, or Calculator Disguise**  
   Click **Try Interactive Demo** to test every feature locally without a backend, sign in to sync real-time chats, or open `./#calc` for the offline scientific calculator. Pressing `Ctrl+Shift+L` (`Cmd+Shift+L`) or hitting your inactivity timer locks the screen back to the calculator.
3. **Generate On-Device Keys (Web Crypto API)**  
   Your browser creates an **ECDH P-256** key-exchange pair and an **ECDSA P-256** signing key pair locally. Private keys never leave your device, and you can verify contacts visually using the **60-digit Safety Number QR code** in **Chat Settings**.
4. **Enforce Youth Safety & Content Moderation**  
   Under-18 accounts are automatically locked to **Private Profile** mode and blocked from public Rooms and Spaces at both the UI layer and Firebase Security Rules (`database.rules.json`). Messages pass through local profanity, NSFW, harassment, and shortened-link filters, while Markdown/HTML is sanitized with **DOMPurify**.
5. **Encrypt Each Message (`E2EE v5`)**  
   Before sending, Circle derives a unique per-message key using **HKDF-SHA-512**, pads the plaintext to **64-byte blocks**, encrypts it with **AES-256-GCM**, attaches a monotonic per-chat sequence number (`seq`) to prevent replay attacks, and signs the payload with **ECDSA**.
6. **Zero-Knowledge Real-Time Sync**  
   Only encrypted, signed payloads travel through Firebase Realtime Database. The recipient's browser verifies the ECDSA signature and `seq` order, then decrypts the message locally.
7. **Export Encrypted Backups (`.circlebak`)**  
   Save your chat history offline at any time into a `.circlebak` archive protected by **PBKDF2 (600,000 iterations) + AES-256-GCM**.

```mermaid
sequenceDiagram
    participant A as Sender Browser
    participant F as Firebase Realtime DB
    participant B as Recipient Browser

    A->>A: 1. Youth & Content Filter + DOMPurify
    A->>A: 2. HKDF-SHA-512 + 64B Pad + AES-256-GCM
    A->>A: 3. Attach seq # + ECDSA P-256 Signature
    A->>F: 4. Push Sealed Ciphertext Only
    F->>B: 5. Real-Time Sync
    B->>B: 6. Verify ECDSA + seq # + Decrypt Locally
```

---

## Key Features

### Security & Encryption (E2EE v5)
- **Zero-Config Cryptography**: Client-side **ECDH P-256** key exchange, **ECDSA P-256** message signatures, **HKDF-SHA-512** per-message key derivation, and **64-byte padded AES-256-GCM**.
- **Replay & Tamper Guard (`v5`)**: Monotonic per-chat sequence numbers (`seq`) detect out-of-order or replayed payloads.
- **Safety Number QR Verification**: Verify 60-digit safety numbers visually via scannable QR codes inside **Chat Settings**.
- **Encrypted Chat Backups (`.circlebak`)**: Export and restore local chat archives using **PBKDF2 (600,000 iterations) + AES-256-GCM**.
- **Calculator Disguise & Auto-Lock**: Launch into an offline scientific calculator (`./#calc`), configure an inactivity auto-lock timer, or trigger instant Panic Lock with `Ctrl+Shift+L` (`Cmd+Shift+L`).

### Youth Safety & Content Moderation
- **Under-18 Protections**: Accounts under 18 automatically receive **Private Profile** lock and are blocked from public Rooms and Spaces in both the UI and `database.rules.json`.
- **All-Chat Censorship**: Strict profanity, NSFW, harassment, and shortened-link filtering across DMs, groups, rooms, and spaces (incoming and outgoing).

### Messaging, Media & Collaboration
- **Built-In Interactive Tools**: Polls, Checklists (`/todo`), Countdown Timers (`/timer`), Focus/Pomodoro Sessions (`/focus`), Decision Wheel (`/wheel`), Markdown Notes (`/md`), Code Snippets (`/code`), Split Expenses (`/split`), Sketchpad (`/sketch`), Tic-Tac-Toe (`/ttt`), View-Once Snaps (`/snap`), Voice Notes, and Confetti (`/confetti`).
- **Quick Replies & Share QR**: Customizable one-tap quick-reply chips bar and scannable room/profile invite QR codes (`/qr`).
- **Device Permissions Manager**: Manage Microphone, Camera, Speaker output selection/testing, and Notifications in **Settings → Privacy**.

### Mobile & PWA Experience
- Instant startup with no splash-screen delay, `100dvh` keyboard-safe layout, iOS safe-area insets, zero tap-delay controls, and left-edge swipe gestures for the sidebar.
- Offline shell caching and CDN asset caching via `sw.js` (`circle-pwa-v9.1`).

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
| `/split`, `/sketch`, `/ttt` | Split expenses, draw on a sketchpad, or play Tic-Tac-Toe |
| `/snap` | Send a view-once Snap |
| `/burn`, `/shrug` | Configure self-destruct timers or insert `¯\_(ツ)_/¯` |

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
│   ├── how-it-works.svg   # 5-step architecture & E2EE workflow diagram
│   ├── icon-192.png       # Documentation icon copy
│   └── icon-512.png       # Documentation icon copy
├── .gitignore
├── LICENSE
└── README.md
```

---

## Self-Hosting & Deployment

### 1. Local Preview / Interactive Demo Mode
No build step or bundler is required. Serve the root directory with any static HTTP server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Open `http://localhost:8080` and click **Try Interactive Demo** to explore all features immediately without a Firebase backend.

### 2. Deploy to Netlify or GitHub Pages
- **Netlify** (used by [circle09.netlify.app](https://circle09.netlify.app)): Drag and drop the repository folder into Netlify Drop or connect your GitHub repo with no build command and publish directory `.`.
- **GitHub Pages**: Push to GitHub, open **Settings → Pages**, and set **Deploy from a branch** (`main` / `/ (root)`). HTTPS is enabled automatically (required for Web Crypto E2EE, Service Worker, and Camera/Mic permissions).

### 3. Firebase Realtime Database Rules
If connecting your own Firebase project, deploy `database.rules.json` via the Firebase CLI:

```bash
firebase deploy --only database
```

---

## License

Released under the [MIT License](./LICENSE).
