# CoWriter – Real‑time Collaborative Notes (Next.js + Firebase)

Live Link - https://cowriter-test.vercel.app/

A full‑stack, production‑ready collaborative note editor. Users can sign up/login (Email/Password, Google, GitHub), create notes, share an invite link, and collaborate in real‑time. Deployed on Vercel; Firestore powers live sync.

---

## 1) Project Overview (What + Why)
- Problem: Let multiple users co‑edit the same note from different devices with low latency and access control.
- Solution: Next.js App Router UI + Firebase Authentication + Firestore (real‑time) for notes + Vercel deploy.
- Highlights:
  - Auth providers: Email/Password, Google, GitHub
  - Real‑time Firestore subscriptions for shared notes
  - Shareable invite links: `/notes/[noteId]`
  - Modern UI: Tailwind, Framer Motion, Lucide icons

---

## 2) Tech Stack and Where/Why Used
- Next.js (React, App Router)
  - Where: `src/app/*`, components in `src/components/*`
  - Why: File‑based routing, SSR/ISR, excellent DX, easy Vercel deploy
- TypeScript
  - Where: All `.ts`/`.tsx` files
  - Why: Typesafety for props, Firestore models, and auth flows
- Tailwind CSS
  - Where: `src/app/globals.css`, `tailwind.config.ts`
  - Why: Rapid, consistent styling and dark‑mode ready UI
- Framer Motion / GSAP
  - Where: UI animations (e.g., `AISummaryPage`, editor toolbars)
  - Why: Smooth micro‑interactions and motion ergonomics
- Firebase (client SDK)
  - Where: `src/lib/firebase.ts` (init), `src/contexts/AuthContext.tsx` (auth), `src/services/collaborativeNotes.ts` (Firestore)
  - Why: Auth + real‑time database with minimal ops overhead
- Vercel
  - Where: CI/CD target, production hosting
  - Why: First‑class Next.js hosting with simple CLI workflow

---

## 3) Repo Layout (Key Paths)
- `src/app/`
  - `page.tsx` – landing
  - `prompt/page.tsx` – compose screen + Login/Invite
  - `notes/[noteId]/page.tsx` – shared/collab note screen
  - `layout.tsx` – wraps app with `AuthProvider`
- `src/components/`
  - `ui/collaborative-note-editor.tsx` – editor with Save, upload, counters
  - `InviteModal.tsx`, `LoginModal.tsx`, `SignupFormDemo.tsx` – auth + invite UI
  - `AISummaryPage.tsx` – analysis showcase
- `src/contexts/AuthContext.tsx` – auth state + methods
- `src/lib/firebase.ts` – Firebase init (auth, firestore, analytics)
- `src/services/collaborativeNotes.ts` – Firestore note CRUD + subscriptions
- `firebase.json`, `firestore.rules` – hosting (local) and security rules

---

## 4) Step‑by‑Step: How This Project Is Made

### 4.1 Bootstrap Next.js + Tailwind
1. Create app:
   ```bash
   npx create-next-app@latest cowriter-test
   ```
2. Add Tailwind:
   ```bash
   npm i -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```
3. Wire fonts, globals, and icons; structure `src/app/*` routes.

### 4.2 Initialize Firebase in the App
1. Install SDK:
   ```bash
   npm i firebase
   ```
2. Configure `src/lib/firebase.ts` with keys (from Firebase console) and export:
   - `auth = getAuth(app)`
   - `db = getFirestore(app)`
   - `analytics = getAnalytics(app)` (browser only)

### 4.3 Authentication (Email/Password, Google, GitHub)
1. Enable providers in Firebase Console → Authentication → Sign-in method.
2. Implement `AuthContext`:
   - `signUp(email, password)` → `createUserWithEmailAndPassword`
   - `signIn(email, password)` → `signInWithEmailAndPassword`
   - `signInWithGoogle()` → `signInWithPopup(new GoogleAuthProvider())`
   - `signInWithGithub()` → `signInWithPopup(new GithubAuthProvider())`
   - `logout()` → `signOut(auth)`
3. Wrap app in `AuthProvider` in `src/app/layout.tsx`.
4. Use `LoginModal`/`SignupFormDemo` to drive flows in the UI.

### 4.4 Firestore Data Model + Realtime
- Collection: `notes`
  - Fields: `content`, `title`, `createdAt`, `createdBy`, `lastModified`, `lastModifiedBy`, `collaborators[]`
- Service `src/services/collaborativeNotes.ts`:
  - `createNote(content, userId)` → `addDoc(collection(db, 'notes'), data)`
  - `getNote(noteId)` → `getDoc(doc(db, 'notes', noteId))`
  - `updateNote(noteId, content, userId)` → `updateDoc`
  - `subscribeToNote(noteId, cb)` → `onSnapshot(doc(...), ...)` for live updates

### 4.5 Editor + Collaboration UX
1. `CollaborativeNoteEditor` manages local text, files, formatting, and Save.
2. From `/prompt`, first Save creates a note then redirects to `/notes/[noteId]`.
3. On `/notes/[noteId]`, `subscribeToNote` keeps all viewers in sync. Clicking Save writes to Firestore.
4. `InviteModal` shows share link: `${origin}/notes/${noteId}` for multi‑user access.

### 4.6 Deployment
- Vercel:
  ```bash
  vercel
  vercel --prod
  ```
- Firebase rules (optional local hosting/testing):
  ```bash
  firebase login
  firebase use cowriter-test-474aa
  firebase deploy --only firestore:rules
  ```

---

## 5) Firebase Concepts Used (with CLI/SDK Snippets)

- Projects & Web Apps: Configure a Web app to obtain `apiKey`, `authDomain`, etc.
- Authentication Providers:
  - Email/Password, Google, GitHub (enable in console, set OAuth redirect domains)
- Authorized Domains:
  - Add `localhost`, your Vercel domain, and `vercel.app` in Auth → Settings → Authorized domains
- Firestore (Document DB):
  - Collections/Docs: `notes/{noteId}`
  - Timestamps: `serverTimestamp()` for `createdAt`, `lastModified`
  - Security Rules: limit read/write; start permissive in dev:
    ```firebase
    rules_version = '2';
    service cloud.firestore {
      match /databases/{database}/documents {
        match /notes/{noteId} {
          allow read, write: if true; // dev only
        }
      }
    }
    ```
- Useful CLI:
  ```bash
  npm i -g firebase-tools
  firebase login
  firebase projects:list
  firebase init # select Firestore, Hosting if needed
  firebase deploy --only firestore:rules
  ```

---

## 6) DSA (Data Structures & Algorithms) Concepts Applied
- Data Structures
  - Document model: Each note is a single Firestore document (flexible schema)
  - Arrays: `collaborators: string[]` for quick membership checks
  - Maps/Objects: Firestore doc payloads for `content`, metadata fields
- Algorithms / Patterns
  - Debounced writes (conceptual): Save on explicit click; could be extended to debounce to reduce write load
  - Real‑time pub/sub: `onSnapshot` acts as an event subscription pattern
  - Idempotent updates: `updateDoc` sets the current content; last writer wins (could extend to OT/CRDT)
  - Optimistic UI: Local state renders immediately; Firestore confirms via snapshot
- Scalability Thoughts
  - Indexing by `createdAt`/`lastModified` for lists
  - Pagination via cursors if listing many notes
  - Conflict resolution roadmap: switch to CRDT (e.g., Yjs) for character‑level merges

---

## 7) Environment & Configuration
- `.env.local`
  - Store Firebase keys (non‑secret client config) and any runtime flags
- `next.config.ts`
  - Build flags, TypeScript/ESLint toggles used during deployment
- Authorized domains (Auth) must include your production URL(s).

---

## 8) Run Locally (Dev)
```bash
npm install
npm run dev
# open http://localhost:3000
```
Login via the top‑right button on `/prompt`, write a note, click Save → app redirects to `/notes/[noteId]`. Share the URL to collaborate.

---

## 9) Troubleshooting
- `auth/unauthorized-domain`: Add your domain(s) in Firebase Auth → Settings → Authorized domains
- Note says “not found”: Ensure the invite link includes the real `noteId` (`/notes/<id>`) and that Firestore rules allow reads
- 403/permission‑denied: Relax rules in dev or ensure `request.auth != null` in write rules for production

---

## 10) Roadmap / Next Steps
- CRDT‑based true real‑time editing (Yjs) for character‑level merges
- Role‑based access control on notes (owner/editor/viewer)
- Autosave + debounced writes
- Note history (append‑only changes collection) and undo/redo
- Offline support w/ Firestore cache

---

## 11) Credits
Built with Next.js, Tailwind, Framer Motion, and Firebase. Deployed on Vercel.
