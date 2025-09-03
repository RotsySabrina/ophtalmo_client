import { app, BrowserWindow } from "electron";
import * as path from "path";
import { fileURLToPath } from 'url'; // Import fileURLToPath
import { dirname } from 'path'; // Import dirname
let mainWindow = null;
function createWindow() {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);
    mainWindow = new BrowserWindow({
        width: 1000,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
        },
    });
    // Charge une page HTML locale (plus tard ton frontend React buildé)
    //mainWindow.loadFile(path.join(__dirname, "index.html"));
    mainWindow.loadURL("http://localhost:5173");
    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}
app.on("ready", createWindow);
app.on("window-all-closed", () => {
    if (process.platform !== "darwin")
        app.quit();
});
app.on("activate", () => {
    if (mainWindow === null)
        createWindow();
});
//# sourceMappingURL=main.js.map