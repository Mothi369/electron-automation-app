import { app, BrowserWindow, shell, ipcMain } from "electron";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
import os from "node:os";
import { update } from "./update";
import dotenv from "dotenv";
import { formBLogin } from "./playwrightScript/formB";
import { formDLogin } from "./playwrightScript/formD";
import { formELogin } from "./playwrightScript/formE";
import { formELoginre } from "./playwrightScript/formF";
import { ex202apwdz } from "./playwrightScript/ex202apwdz";
import { ex202argdzncc } from "./playwrightScript/ex202argdzncc";
import { ex202atgedz } from "./playwrightScript/ex202atgedz";
import { ex202bpd } from "./playwrightScript/ex202bpd";
import { ex203alpf } from "./playwrightScript/ex203alpf";
import { ex203detf } from "./playwrightScript/ex203detf";
import { ex203dsd } from "./playwrightScript/ex203dsd";
import { formALogin } from "./playwrightScript/formA";
import { formCLogin } from "./playwrightScript/formC";
import { ex202aegdzLogin } from "./playwrightScript/Ex202aegdz";
import { ex202atgdzLogin } from "./playwrightScript/Ex202atgdz";
import { ex203bLogin } from "./playwrightScript/Ex203b";
import { ex203cLogin } from "./playwrightScript/Ex203c";

dotenv.config();

const require = createRequire(import.meta.url);
//const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Manually define __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// The built directory structure
//
// ├─┬ dist-electron
// │ ├─┬ main
// │ │ └── index.js    > Electron-Main
// │ └─┬ preload
// │   └── index.mjs   > Preload-Scripts
// ├─┬ dist
// │ └── index.html    > Electron-Renderer
//
process.env.APP_ROOT = path.join(__dirname, "../..");

export const MAIN_DIST = path.join(process.env.APP_ROOT, "dist-electron");
export const RENDERER_DIST = path.join(process.env.APP_ROOT, "dist");
export const VITE_DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL;

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL
  ? path.join(process.env.APP_ROOT, "public")
  : RENDERER_DIST;

// Disable GPU Acceleration for Windows 7
if (os.release().startsWith("6.1")) app.disableHardwareAcceleration();

// Set application name for Windows 10+ notifications
if (process.platform === "win32") app.setAppUserModelId(app.getName());

if (!app.requestSingleInstanceLock()) {
  app.quit();
  process.exit(0);
}

let win: BrowserWindow | null = null;
const preload = path.join(__dirname, "../preload/index.mjs");
const indexHtml = path.join(RENDERER_DIST, "index.html");

async function createWindow() {
  win = new BrowserWindow({
    title: "Main window",
    icon: path.join(process.env.VITE_PUBLIC, "public/taxlabsLogo.svg"),
    webPreferences: {
      preload,
      // Warning: Enable nodeIntegration and disable contextIsolation is not secure in production
      // nodeIntegration: true,

      // Consider using contextBridge.exposeInMainWorld
      // Read more on https://www.electronjs.org/docs/latest/tutorial/context-isolation
      // contextIsolation: false,
    },
  });

  if (VITE_DEV_SERVER_URL) {
    // #298
    win.loadURL(VITE_DEV_SERVER_URL);
    // Open devTool if the app is not packaged
    win.webContents.openDevTools();
  } else {
    win.loadFile(indexHtml);
  }

  // Test actively push message to the Electron-Renderer
  win.webContents.on("did-finish-load", () => {
    win?.webContents.send("main-process-message", new Date().toLocaleString());
  });

  // Make all links open with the browser, not with the application
  win.webContents.setWindowOpenHandler(({ url }: any) => {
    if (url.startsWith("https:")) shell.openExternal(url);
    return { action: "deny" };
  });

  // Auto update
  update(win);
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  win = null;
  if (process.platform !== "darwin") app.quit();
});

app.on("second-instance", () => {
  if (win) {
    // Focus on the main window if the user tried to open another
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.on("activate", () => {
  const allWindows = BrowserWindow.getAllWindows();
  if (allWindows.length) {
    allWindows[0].focus();
  } else {
    createWindow();
  }
});

// New window example arg: new windows url
ipcMain.handle("open-win", (_: any, arg: any) => {
  const childWindow = new BrowserWindow({
    webPreferences: {
      preload,
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  if (VITE_DEV_SERVER_URL) {
    childWindow.loadURL(`${VITE_DEV_SERVER_URL}#${arg}`);
  } else {
    childWindow.loadFile(indexHtml, { hash: arg });
  }
});

ipcMain.handle("open-url", async (_: any, filedExciseList: any[]) => {
  /*   if (!Array.isArray(filedExciseList) || filedExciseList.length === 0) {
    console.log("No valid form names received.");
    return;
  } */
  console.log("Starting automation for forms:", filedExciseList);

  for (const exciseForm of filedExciseList) {
    console.log(`Starting automation for ${exciseForm}...`);

    switch (exciseForm?.formName) {
      case "ex201releasefromdesignatedzone":
        await formALogin(exciseForm);
        break;
      case "ex201import":
        await formBLogin(exciseForm);
        break;
      case "ex201importoreexport":
        await formCLogin(exciseForm);
        break;
      case "ex202aconsumptionofgoodswithinadz":
        await formDLogin(exciseForm);
        break;
      case "ex202aimporttodznocustomcheckimport":
        await formELogin(exciseForm);
        break;
      case "ex202aimporttodznocustomcheckimporttoreexport":
        await formELoginre(exciseForm);
        break;
      case "ex202aproductionwithindz":
        await ex202apwdz(exciseForm);
        break;
      case "ex202areleasegoodsfromdesignatedzone":
        await ex202argdzncc(exciseForm);
        break;
      case "ex202atransfergoodsforexportfromadz":
        await ex202atgedz(exciseForm);
        break;
      case "ex202bproducerdeclaration":
        await ex202bpd(exciseForm);
        break;
      case "ex203alocalpurchaseform":
        await ex203alpf(exciseForm);
        break;
      case "ex203deductibleexcisetaxform":
        await ex203detf(exciseForm);
        break;
      case "ex203dstockpiledeclaration":
        await ex203dsd(exciseForm);
        break;
      case "ex202aentergoodsintoadesignatedzone":
        await ex202aegdzLogin(exciseForm);
        break;
      case "ex202atransfergoodstoanotherdz":
        await ex202atgdzLogin(exciseForm);
        break;
      case "ex202blostanddamagedeclaration":
        await ex203bLogin(exciseForm);
        break;
      case "ex203ctransferofownershipwithindz":
        await ex203cLogin(exciseForm);
        break;
      default:
        console.log(`Invalid form name: ${exciseForm?.formName}`);
    }
    console.log(`Completed automation for ${exciseForm.formName}.`);
  }
  console.log("All automations completed.");
});
