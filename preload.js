// Exposes only a harmless, read-only marker to the page; no Node, no filesystem.
contextBridge = require('electron').contextBridge;
contextBridge.exposeInMainWorld('__radiusShell', { version: 1, platform: process.platform });
