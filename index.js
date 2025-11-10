// index.js - Main Electron file

const { app, BrowserWindow } = require('electron');
const path = require('path');

// Create the main window
function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      nodeIntegration: true,   // easier for beginners, allows using JS normally
      contextIsolation: false  // allows direct access to DOM from renderer scripts
    }
  });

  // Load the first page (welcome page)
  mainWindow.loadFile(path.join(__dirname, 'renderer', 'welcome.html'));

  // Open DevTools (you can comment this out when presenting)
  // mainWindow.webContents.openDevTools();
}

// When the app is ready, create the window
app.whenReady().then(createWindow);

// Quit the app when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Re-create the window when the app icon is clicked (macOS only)
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
