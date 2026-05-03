import { app, BrowserWindow } from "electron";
import path from "path";
import url from "url";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createMainWindow() {
  console.log("Membuat jendela...");

  const mainWindow = new BrowserWindow({
    title: "goodLuckie",
    width: 400,
    transparent: true,
    height: 480,
    frame: false, 
  });

  const startUrl = url.format({
    pathname: path.join(__dirname, "../dist/index.html"),
    protocol: "file:",
    slashes: true,
  });

  mainWindow.setMenuBarVisibility(false);
  mainWindow.loadURL("http://localhost:5173");
}

app.whenReady().then(createMainWindow);