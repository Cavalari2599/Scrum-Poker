import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'

// Values come from environment variables (see .env.example). They are injected
// at build time by Vite and are safe to expose: Firebase web config is public
// and access is restricted by Realtime Database security rules.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

/** True when every required Firebase key is present. */
export const isFirebaseConfigured = Object.values(firebaseConfig).every(Boolean)

// Only initialize when fully configured: getDatabase() throws without a
// databaseURL, which would otherwise crash the whole app (even the home page).
// When unconfigured, `db` stays null and the UI shows a setup notice instead.
let db = null

if (isFirebaseConfigured) {
  const app = initializeApp(firebaseConfig)
  db = getDatabase(app)
} else {
  console.warn(
    '[Scrum Poker] Firebase is not configured. Copy .env.example to .env and ' +
      'fill in your project keys to enable real-time multiplayer.',
  )
}

export { db }
