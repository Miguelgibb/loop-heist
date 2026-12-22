// Runs before the game. Connects it to the phone, then starts it.
import { App } from '@capacitor/app';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Preferences } from '@capacitor/preferences';
import { Share } from '@capacitor/share';

const KEY = 'loopheist';
const quiet = (p) => p.catch(() => {});

window.NATIVE = {
  buzz(kind) {
    if (kind === 'error') quiet(Haptics.notification({ type: NotificationType.Error }));
    else if (kind === 'success') quiet(Haptics.notification({ type: NotificationType.Success }));
    else quiet(Haptics.impact({ style: kind === 'medium' ? ImpactStyle.Medium : ImpactStyle.Light }));
  },
  save: (json) => quiet(Preferences.set({ key: KEY, value: json })),
  share: (text) => quiet(Share.share({ text, dialogTitle: 'Share your heist' })),
};

// The phone may clear web storage when it is short of space, so bring back the native copy if the web one is gone.
async function restore() {
  try {
    if (localStorage.getItem(KEY)) return;
    const { value } = await Preferences.get({ key: KEY });
    if (value) localStorage.setItem(KEY, value);
  } catch (e) { /* start fresh */ }
}

quiet(App.addListener('backButton', () => { if (!window.goBack?.()) App.exitApp(); }));

// never let a slow restore keep the game from starting
Promise.race([restore(), new Promise((r) => setTimeout(r, 1500))]).then(() => {
  const s = document.createElement('script');
  s.src = 'game.js';
  document.body.append(s);
});
