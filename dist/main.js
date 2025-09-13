import { app, BrowserWindow } from "electron";
import * as path from "path";
import { fileURLToPath } from 'url';
import { dirname } from 'path';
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
    // Charge une page HTML localel
    //mainWindow.loadFile(path.join(__dirname, "index.html"));
    mainWindow.loadURL("http://localhost:3001");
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