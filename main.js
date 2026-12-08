const { app, BrowserWindow } = require('electron');
const path = require('path');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1400, height: 900, autoHideMenuBar: true, icon: path.join(__dirname, 'icon.png') });
  win.maximize();
  win.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
