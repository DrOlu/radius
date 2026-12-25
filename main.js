// Radius — a thin native window onto the hosted app at radius.earendil.com.
// It is a *shell*, not a copy: every request goes to the real origin, so
// Turnstile and session binding behave exactly as they do in a browser.
const { app, BrowserWindow, shell, Menu, nativeTheme } = require('electron');
const path = require('path');

const START_URL = 'https://radius.earendil.com/enter';
// Identify as a plain browser rather than "Radius/1.0.0": the shell is a Chromium
// browser, and a non-browser UA token makes Cloudflare Turnstile withhold its human
// check. NOTE: even with this set, Turnstile still detects the embedded runtime via
// navigator.webdriver=true in automated runs; real users clicking by hand are the
// intended path (see README).
const BROWSER_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';
const ALLOWED_HOSTS = new Set(['radius.earendil.com', 'challenges.cloudflare.com', 'accounts.google.com']);

function isAllowed(url) {
  try { return ALLOWED_HOSTS.has(new URL(url).hostname); } catch { return false; }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 840, minWidth: 480, minHeight: 640,
    title: 'Radius',
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#0b0b0b' : '#ffffff',
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, nodeIntegration: false, sandbox: true,
    },
  });
  win.loadURL(START_URL);

  // Keep navigation inside the app only for Radius itself; everything else opens
  // in the user's browser (docs, terms, OAuth providers we don't pin).
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowed(url) && url.includes('radius.earendil.com')) return { action: 'allow' };
    shell.openExternal(url); return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!isAllowed(url)) { e.preventDefault(); shell.openExternal(url); }
  });
  win.webContents.on('did-finish-load', () => win.setTitle('Radius'));
  return win;
}

// Minimal menu: everything a login needs, nothing that exposes devtools by default.
Menu.setApplicationMenu(Menu.buildFromTemplate([
  ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
  { role: 'editMenu' },
  { role: 'viewMenu' },
  { role: 'windowMenu' },
]));

app.whenReady().then(() => {
  app.userAgentFallback = BROWSER_UA;
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
