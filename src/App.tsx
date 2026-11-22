import { AppShell } from './app/AppShell';

/**
 * Composition root. The app underneath — landing page, sign-in,
 * dashboard, or the public student submission — renders at once.
 *
 * The logo splash (v0.8.1) is no longer played here: it covered
 * the whole screen for 7 seconds on every full load, so a
 * signed-out visitor saw only a logo on blank white before the
 * landing page painted. It now lives in AppShell and only plays
 * for a lecturer who loads the app already signed in (v0.19.0).
 */
export default function App() {
  return <AppShell />;
}
