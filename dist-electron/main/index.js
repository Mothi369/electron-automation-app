import { app, ipcMain, BrowserWindow, shell } from "electron";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path$1 from "node:path";
import os from "node:os";
import * as dotenv from "dotenv";
import dotenv__default from "dotenv";
import { chromium } from "playwright";
import { createWorker } from "tesseract.js";
import fs from "fs";
import path from "path";
const { autoUpdater } = createRequire(import.meta.url)("electron-updater");
function update(win2) {
  autoUpdater.autoDownload = false;
  autoUpdater.disableWebInstaller = false;
  autoUpdater.allowDowngrade = false;
  autoUpdater.on("checking-for-update", function() {
  });
  autoUpdater.on("update-available", (arg) => {
    win2.webContents.send("update-can-available", { update: true, version: app.getVersion(), newVersion: arg == null ? void 0 : arg.version });
  });
  autoUpdater.on("update-not-available", (arg) => {
    win2.webContents.send("update-can-available", { update: false, version: app.getVersion(), newVersion: arg == null ? void 0 : arg.version });
  });
  ipcMain.handle("check-update", async () => {
    if (!app.isPackaged) {
      const error = new Error("The update feature is only available after the package.");
      return { message: error.message, error };
    }
    try {
      return await autoUpdater.checkForUpdatesAndNotify();
    } catch (error) {
      return { message: "Network error", error };
    }
  });
  ipcMain.handle("start-download", (event) => {
    startDownload(
      (error, progressInfo) => {
        if (error) {
          event.sender.send("update-error", { message: error.message, error });
        } else {
          event.sender.send("download-progress", progressInfo);
        }
      },
      () => {
        event.sender.send("update-downloaded");
      }
    );
  });
  ipcMain.handle("quit-and-install", () => {
    autoUpdater.quitAndInstall(false, true);
  });
}
function startDownload(callback, complete) {
  autoUpdater.on("download-progress", (info) => callback(null, info));
  autoUpdater.on("error", (error) => callback(error, null));
  autoUpdater.on("update-downloaded", complete);
  autoUpdater.downloadUpdate();
}
dotenv.config();
async function downloadFile(page, fileUrl, folderName) {
  const response = await page.request.get(fileUrl);
  if (!response.ok()) {
    throw new Error(`Failed to download file: ${response.status()}`);
  }
  const contentType = response.headers()["content-type"];
  let fileExtension = "";
  switch (contentType) {
    case "image/jpeg":
      fileExtension = ".jpg";
      break;
    case "image/png":
      fileExtension = ".png";
      break;
    case "image/gif":
      fileExtension = ".gif";
      break;
    case "application/pdf":
      fileExtension = ".pdf";
      break;
    case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
      fileExtension = ".xlsx";
      break;
    case "application/octet-stream":
      fileExtension = ".xlsx";
      break;
    default:
      fileExtension = "";
  }
  const fileName = `file${fileExtension}`;
  const filePath = path.join(folderName, fileName);
  if (!fs.existsSync(folderName)) {
    fs.mkdirSync(folderName);
  }
  const buffer = await response.body();
  fs.writeFileSync(filePath, buffer);
  console.log(`File downloaded successfully: ${fileName}`);
}
async function validateEmail(page) {
  const emailText = await page.locator("[id$=emailId]").first().textContent();
  if ((emailText == null ? void 0 : emailText.trim()) !== process.env.PORTAL_EMAIL) {
    throw new Error(`Email is not matched`);
  }
}
async function getByPartialId(page, start, end) {
  return page.locator(
    `xpath=//*[starts-with(@id, '${start}') and substring(@id, string-length(@id) - string-length('${end}') + 1) = '${end}']`
  );
}
async function selectForm(page, excontainerid, extitleid, exdescriptionid, excreatenewid, exname, exdescription) {
  const container = await getByPartialId(
    page,
    excontainerid.substring(0, 21),
    excontainerid.substring(excontainerid.length - 25)
  );
  await container.scrollIntoViewIfNeeded();
  await container.waitFor({ state: "visible" });
  const exNameElement = container.getByText(exname);
  const exDescriptionElement = container.getByText(exdescription);
  if (!await exNameElement.isVisible()) {
    throw new Error(
      `Expected element with text "${exname}" to be visible, but it is not.`
    );
  }
  if (!await exDescriptionElement.isVisible()) {
    throw new Error(
      `Expected element with text "${exdescription}" to be visible, but it is not.`
    );
  }
  await container.getByText(excreatenewid).click();
}
async function validateUrl(page, expectedUrl) {
  await page.waitForURL(expectedUrl, { timeout: 2e5 });
  const currentUrl = page.url();
  if (currentUrl !== expectedUrl) {
    throw new Error(`Expected URL: ${expectedUrl}, but got: ${currentUrl}`);
  }
}
async function clickElement(page, selector) {
  await page.locator(selector).click();
}
async function clickXpathElement(page, xpathSelector) {
  const element = page.locator(xpathSelector);
  await element.waitFor({ state: "visible" });
  await element.click();
}
async function closePopupIfPresent(page, popupSelector, closeButtonSelector) {
  await page.waitForTimeout(3e3);
  const popup = page.locator(popupSelector).first();
  if (await popup.isVisible()) {
    await page.locator(closeButtonSelector).click();
  } else {
    console.log("No popup found");
  }
}

async function inputField(page, selector, inputValue) {
  const inputElement = page.locator(selector);
  await inputElement.fill(inputValue);
  await inputElement.press("Enter");
  await page.waitForTimeout(1500);
}
async function inputDate(page, selector, inputValue) {
  function isValidFormattedDate(date) {
    const datePattern = /^\d{2}\/\d{2}\/\d{4}$/;
    return datePattern.test(date);
  }
  function formatDate(dateStr) {
    if (isValidFormattedDate(dateStr)) {
      return dateStr;
    }
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      console.error("Invalid date format:", dateStr);
      return "Invalid Date";
    }
    return date.toLocaleDateString("en-GB");
  }
  const formattedDate = formatDate(inputValue);
  console.log("Formatted Date:", formattedDate);
  if (formattedDate === "Invalid Date") {
    throw new Error(`Invalid date input: ${inputValue}`);
  }
  const inputElement = page.locator(selector);
  await inputElement.fill(formattedDate);
  await inputElement.press("Enter");
  await page.waitForTimeout(1500);
}
async function uploadingFile(page, inputSelector, filePath) {
  await page.waitForTimeout(5e3);
  await page.locator(inputSelector).setInputFiles(filePath);
  await page.waitForTimeout(5e3);
}
async function selectFromDropdown(page, dropdownSelector, value) {
  await page.locator(dropdownSelector).locator(`text=${value}`).click();
  await page.keyboard.press("Enter");
  page.waitForTimeout(3e3);
}

async function loginFTA(page, data2) {
  await page.goto(data2.Values.url);
  await page.locator("//*[@id='__xmlview0--otherLoginLink']").click();
  await page.locator("//*[@id='__xmlview0--email-inner']").fill(process.env.PORTAL_EMAIL);
  await page.locator("//*[@id='__xmlview0--PasswordInput-inner']").fill(process.env.PORTAL_PASSWORD);
  await page.waitForTimeout(5e3);
  await page.getByTitle("Synchronize").click();
  const worker = await createWorker();
  await page.locator("#captcha-pad-logon").screenshot({ path: "captcha.png" });
  const {
    data: { text }
  } = await worker.recognize("captcha.png");
  await page.getByRole("textbox", { name: "Enter security code" }).fill(text.trim());
  await worker.terminate();
  await page.getByRole("button", { name: "Login" }).click();
  if (fs.existsSync("captcha.png")) {
    fs.unlinkSync("captcha.png");
    console.log("Captcha image file deleted successfully");
  } else {
    console.log("Captcha image file not found");
  }
}



const Values = {
  TRN: "xxxxxxxxxx",
  name: "Company Name",
  url: "portal link",
  land_url: "portal link"
};
const LocatorsPath = {
  captcha_element_id: "xxxxxxxxxx",
  emailInputField_id: "xxxxxxxxxx",
  passwordInputField_id: "xxxxxxxxxx",
  captchaInputField_id: "xxxxxxxxxx",
  loginButton_id: "xxxxxxxxxx",
  profileButton_xpath: "xxxxxxxxxx",
  Tax_xpath: "xxxxxxxxxx",
  PopUp_Selector: "xxxxxxxxxx",
  PopUp_Accept: "xxxxxxxxxx",
  refresh_captcha_id: "xxxxxxxxxx",
  loginProfile_xpath: "xxxxxxxxxx",
  ramda_dropDown_id: "xxxxxxxxxx",
  check_box_xpath: "xxxxxxxxxx",
  start_button_xpath: "xxxxxxxxxx",
  tax_scroll: "xxxxxxxxxx",
  login_text_validation_id: "xxxxxxxxxx",
  Alert_Dialog_xpath: "xxxxxxxxxx",
  Alert_Accept_xpath: "xxxxxxxxxx",
  TRN_validation_Xpath: "xxxxxxxxxx"
};
const locators_ex = {
   tax_createNew_id: "xxxxxxxxxx",
  tax_checkbox_id: "xxxxxxxxxx",
  tax_Start_xpath: "xxxxxxxxxx",
  tax_zone_id: "xxxxxxxxxx",
  tax_emirates_DropDown_id: "xxxxxxxxxx",
  tax_date_id: "xxxxxxxxxx",
  tax_Port_DropDown_id: "xxxxxxxxxx",
  tax_emirates_list_id: "xxxxxxxxxx",
  tax_port_list_id: "xxxxxxxxxx",
  tax_next_xpath: "xxxxxxxxxx",
  tax_download_id: "xxxxxxxxxx",
  tax_upload_id: "xxxxxxxxxx",
  tax_validate_id: "xxxxxxxxxx",
  tax_validate_xpath: "xxxxxxxxxx",
  tax_cons_date_id: "xxxxxxxxxx",
  tax_export_date_id: "xxxxxxxxxx",
  tax_period_Dropdown_id: "xxxxxxxxxx",
  tax_period_list_id: "xxxxxxxxxx",
  _comment: "Below are the Designated zone validation xpaths",
  nameOfthe_dz_value: "xxxxxxxxxx",
  nameOfthe_dz_arbic_value: "xxxxxxxxxx",
  warehouse_regist_number: "xxxxxxxxxx",
  nameof_warehouse_keeper_value: "xxxxxxxxxx",
  nameof_warehouse_keeper_arbic_value: "xxxxxxxxxx",
  _comment2: "Below are the destination Designated zone validation xpaths",
  nameOfthe_dest_dz_value: "xxxxxxxxxx",
  nameOfthe_dest_dz_arbic_value: "xxxxxxxxxx",
  warehouse_dest_regist_number: "xxxxxxxxxx",
  nameof_dest_warehouse_keeper_value: "xxxxxxxxxx",
  nameof_dest_warehouse_keeper_arbic_value: "xxxxxxxxxx"
};
const commonData = {
  Values,
  LocatorsPath,
  locators_ex
};
//formB
const EntryValues$c = {
  formB_Description: "xxxxxxxxxx",
  formB_zone_number: "xxxxxxxxxx",
  formB_emirates: "xxxxxxxxxx",
  formB_port: "xxxxxxxxxx",
  formB_date: "xxxxxxxxxx",
  formB_filePath: "formBData/file.xlsx",
  file_url: "https://file_url.xlsx",
  formB_url: "xxxxxxxxxx"
};
const locators_formB = {
  formB_container_id: "xxxxxxxxxx",
  formB_title_id: "xxxxxxxxxx",
  formB_description_id: "xxxxxxxxxx",
  formB_import_id: "xxxxxxxxxx"
};
const formBData = {
  EntryValues: EntryValues$c,
  locators_formB
};
const data$g = { ...commonData, ...formBData };
dotenv__default.config();
async function formBLogin(form) {
  var _a, _b, _c, _d, _e;
  console.log("formBLogin--", form);
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(2e5);
  try {
    await downloadFile(page, form.ftaFileUrls[0], "formBData");
    await loginFTA(page, data$g);
    await validateUrl(page, data$g.Values.land_url);
    await validateEmail(page);
    await clickXpathElement(page, data$g.LocatorsPath.profileButton_xpath);
    await closePopupIfPresent(
      page,
      data$g.LocatorsPath.PopUp_Selector,
      data$g.LocatorsPath.PopUp_Accept
    );
    await clickXpathElement(page, data$g.LocatorsPath.Tax_xpath);
    await selectForm(
      page,
      data$g.locators_formB.formB_container_id,
      data$g.locators_formB.formB_title_id,
      data$g.locators_formB.formB_description_id,
      data$g.locators_ex.EX_createNew_id,
      "xxxx",
      data$g.EntryValues.formB_Description
    );
    await validateUrl(page, data$g.EntryValues.formB_url);
    await clickElement(page, data$g.locators_ex.EX_checkbox_id);
    await clickXpathElement(page, data$g.locators_ex.EX_Start_xpath);
    await clickElement(page, data$g.locators_ex.EX_emirates_DropDown_id);
    await selectFromDropdown(
      page,
      data$g.locators_ex.EX_emirates_list_id,
      // data.EntryValues.formB_emirates
      //form.templateData.mappedData[4].value
      (_a = form.templateData.mappedData.find(
        (item) => item.key === "xxxx"
      )) == null ? void 0 : _a.value
    );
    await inputDate(
      page,
      data$g.locators_ex.EX_date_id,
      //data.EntryValues.formB_date
      (_b = form.templateData.mappedData.find(
        (item) => item.key === "xxxx"
      )) == null ? void 0 : _b.value
      // form.templateData.mappedData[7].value
    );
    await clickXpathElement(page, data$g.locators_formB.formB_import_id);
    await clickElement(page, data$g.locators_ex.EX_Port_DropDown_id);
    await selectFromDropdown(
      page,
      data$g.locators_ex.EX_port_list_id,
      //data.EntryValues.formB_port
      (_c = form.templateData.mappedData.find((item) => item.key === "port_of_entry")) == null ? void 0 : _c.value
      //form.templateData.mappedData[6].value
    );
    await selectOptionBasedOnValue(
      page,
      (_d = form.templateData.mappedData.find(
        (item) => item.key === "xxx"
      )) == null ? void 0 : _d.value,
      // form.templateData.mappedData[8].value,
      (_e = form.templateData.mappedData.find(
        (item) => item.key === "xxx"
      )) == null ? void 0 : _e.value
      //form.templateData.mappedData[10].value
    );
    await clickXpathElement(page, data$g.locators_ex.tax_next_xpath);
    await uploadingFile(
      page,
      data$g.locators_ex.tax_upload_id,
      data$g.EntryValues.formB_filePath
    );
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    await browser.close();
  }
}

//formA
const EntryValues$1 = {
  formA_emirates: "xxxxxxxxxx",
  formA_Description: "xxxxxxxxxx",
  formA_zone_number: "xxxxxxxxxx",
  formA_date: "xxxxxxxxxx",
  formA_filePath: "formAData/file.xlsx",
  file_url: "https://file_url.xlsx",
  formA_url: "xxxxxxxxxx"
};
const locators_formA = {
  formA_container_id: "xxxxxxxxxx",
  formA_title_id: "xxxxxxxxxx",
  formA_description_id: "xxxxxxxxxx",
  formA_DZ_id: "xxxxxxxxxx"
};
const formAData = {
  EntryValues: EntryValues$1,
  locators_formA
};
const data$5 = { ...commonData, ...formAData };
dotenv__default.config();
async function formALogin(form) {
  var _a, _b, _c;
  console.log("formALogin--", form);
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(2e5);
  try {
    await downloadFile(page, form.ftaFileUrls[0], "formAData");
    await loginFTA(page, data$5);
    await validateUrl(page, data$5.Values.land_url);
    await validateEmail(page);
    await clickXpathElement(page, data$5.LocatorsPath.taxableProfileButton_xpath);
    await closePopupIfPresent(
      page,
      data$5.LocatorsPath.PopUp_Selector,
      data$5.LocatorsPath.PopUp_Accept
    );
    await clickXpathElement(page, data$5.LocatorsPath.Tax_xpath);
    await selectForm(
      page,
      data$5.locators_formA.formA_container_id,
      data$5.locators_formA.formA_title_id,
      data$5.locators_formA.formA_description_id,
      data$5.locators_ex.tax_createNew_id,
      "xxx",
      data$5.EntryValues.formA_Description
    );
    await validateUrl(page, data$5.EntryValues.formA_url);
    await clickElement(page, data$5.locators_ex.tax_checkbox_id);
    await clickXpathElement(page, data$5.locators_ex.tax_Start_xpath);
    await clickElement(page, data$5.locators_ex.tax_emirates_DropDown_id);
    await selectFromDropdown(
      page,
      data$5.locators_ex.tax_emirates_list_id,
      // data.EntryValues.formA_emirates
      (_a = form.templateData.mappedData.find(
        (item) => item.key === "xxxx"
      )) == null ? void 0 : _a.value
      //form.templateData.mappedData[4].value
    );
    await inputDate(
      page,
      data$5.locators_ex.EX_date_id,
      //data.EntryValues.formA_date
      (_b = form.templateData.mappedData.find(
        (item) => item.key === "expected_date_of_import"
      )) == null ? void 0 : _b.value
      // form.templateData.mappedData[5].value
    );
    await clickElement(page, data$5.locators_formA.formA_DZ_id);
    await inputField(
      page,
      data$5.locators_ex.EX_zone_id,
      // data.EntryValues.formA_zone_number
      (_c = form.templateData.mappedData.find(
        (item) => item.key === "designated_zone_number"
      )) == null ? void 0 : _c.value
      //form.templateData.mappedData[7].value
    );
    await clickXpathElement(page, data$5.locators_ex.Ex_validate_xpath);
    await clickXpathElement(page, data$5.locators_ex.EX_next_xpath);
    await uploadingFile(
      page,
      data$5.locators_ex.EX_upload_id,
      data$5.EntryValues.formA_filePath
    );
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    await browser.close();
  }
}
//formC
const EntryValues = {
  formC_date: "xxxxxxxxxx",
  formC_emirates: "xxxxxxxxxx",
  formC_port: "xxxxxxxxxx",
  formC_Description: "xxxxxxxxxx",
  formC_filePath: "formCData/file.xlsx",
  file_url: "https://file_url.xlsx",
  formC_url: "xxxxxxxxxx"
};
const locators_formC = {
  formC_container_id: "xxxxxxxxxx",
  formC_title_id: "xxxxxxxxxx",
  formC_description_id: "xxxxxxxxxx",
  formC_reim_id: "xxxxxxxxxx"
};
const formCData = {
  EntryValues,
  locators_formC
};
const data$4 = { ...commonData, ...formCData };
dotenv__default.config();
async function formCLogin(form) {
  var _a, _b, _c;
  console.log("formCLogin--", form);
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(2e5);
  try {
    await downloadFile(page, form.ftaFileUrls[0], "formCData");
    await loginFTA(page, data$4);
    await validateUrl(page, data$4.Values.land_url);
    await validateEmail(page);
    await clickXpathElement(page, data$4.LocatorsPath.taxableProfileButton_xpath);
    await closePopupIfPresent(
      page,
      data$4.LocatorsPath.PopUp_Selector,
      data$4.LocatorsPath.PopUp_Accept
    );
    await clickXpathElement(page, data$4.LocatorsPath.tax_xpath);
    await selectForm(
      page,
      data$4.locators_formC.formC_container_id,
      data$4.locators_formC.formC_title_id,
      data$4.locators_formC.formC_description_id,
      data$4.locators_ex.EX_createNew_id,
      "EX201",
      data$4.EntryValues.formC_Description
    );
    await validateUrl(page, data$4.EntryValues.formC_url);
    await clickElement(page, data$4.locators_ex.tax_checkbox_id);
    await clickXpathElement(page, data$4.locators_ex.tax_Start_xpath);
    await validateTRNandName(page, data$4.Values.TRN, data$4.Values.name);
    await clickElement(page, data$4.locators_formC.formC_reim_id);
    await inputDate(
      page,
      data$4.locators_ex.tax_date_id,
      //data.EntryValues.formC_date
      (_a = form.templateData.mappedData.find(
        (item) => item.key === "xxxx"
      )) == null ? void 0 : _a.value
      // form.templateData.mappedData[5].value
    );
    await clickElement(page, data$4.locators_ex.EX_emirates_DropDown_id);
    await selectFromDropdown(
      page,
      data$4.locators_ex.tax_emirates_list_id,
      // data.EntryValues.formC_emirates
      (_b = form.templateData.mappedData.find(
        (item) => item.key === "xxxx"
      )) == null ? void 0 : _b.value
      //form.templateData.mappedData[4].value
    );
    await clickElement(page, data$4.locators_ex.tax_Port_DropDown_id);
    await selectFromDropdown(
      page,
      data$4.locators_ex.tax_port_list_id,
      //data.EntryValues.formC_port
      (_c = form.templateData.mappedData.find(
        (item) => item.key === "xxxx"
      )) == null ? void 0 : _c.value
      // form.templateData.mappedData[7].value
    );
    await clickXpathElement(page, data$4.locators_ex.tax_next_xpath);
    await uploadingFile(
      page,
      data$4.locators_ex.tax_upload_id,
      data$4.EntryValues.formC_filePath
    );
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    await browser.close();
  }
}

dotenv__default.config();
createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path$1.dirname(__filename);
process.env.APP_ROOT = path$1.join(__dirname, "../..");
const MAIN_DIST = path$1.join(process.env.APP_ROOT, "dist-electron");
const RENDERER_DIST = path$1.join(process.env.APP_ROOT, "dist");
const VITE_DEV_SERVER_URL = process.env.VITE_DEV_SERVER_URL;
process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path$1.join(process.env.APP_ROOT, "public") : RENDERER_DIST;
if (os.release().startsWith("6.1")) app.disableHardwareAcceleration();
if (process.platform === "win32") app.setAppUserModelId(app.getName());
if (!app.requestSingleInstanceLock()) {
  app.quit();
  process.exit(0);
}
let win = null;
const preload = path$1.join(__dirname, "../preload/index.mjs");
const indexHtml = path$1.join(RENDERER_DIST, "index.html");
async function createWindow() {
  win = new BrowserWindow({
    title: "Main window",
    icon: path$1.join(process.env.VITE_PUBLIC, "public/logo.svg"),
    webPreferences: {
      preload
    }
  });

  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
    win.webContents.openDevTools();
  } else {
    win.loadFile(indexHtml);
  }
  win.webContents.on("did-finish-load", () => {
    win == null ? void 0 : win.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https:")) shell.openExternal(url);
    return { action: "deny" };
  });
  update(win);
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
  win = null;
  if (process.platform !== "darwin") app.quit();
});
app.on("second-instance", () => {
  if (win) {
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
ipcMain.handle("open-win", (_, arg) => {
  const childWindow = new BrowserWindow({
    webPreferences: {
      preload,
      nodeIntegration: true,
      contextIsolation: false
    }
  });
  if (VITE_DEV_SERVER_URL) {
    childWindow.loadURL(`${VITE_DEV_SERVER_URL}#${arg}`);
  } else {
    childWindow.loadFile(indexHtml, { hash: arg });
  }
});
ipcMain.handle("open-url", async (_, filedTaxList) => {
  console.log("Starting automation for forms:", filedTaxList);
  for (const form of filedTaxList) {
    console.log(`Starting automation for ${form}...`);
    switch (form == null ? void 0 : form.formName) {
      case "formA":
        await formALogin(form);
        break;
      case "formB":
        await formBLogin(form);
        break;
      case "formC":
        await formCLogin(form);
        break;
      
      default:
        console.log(`Invalid form name: ${form == null ? void 0 : form.formName}`);
    }
    console.log(`Completed automation for ${form.formName}.`);
  }
  console.log("All automations completed.");
});
export {
  MAIN_DIST,
  RENDERER_DIST,
  VITE_DEV_SERVER_URL
};
//# sourceMappingURL=index.js.map
