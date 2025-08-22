import { createWorker } from "tesseract.js";
import * as dotenv from "dotenv";
import fs from "fs";
import path from "path";
dotenv.config();

// Download file
export async function downloadFile(page: any, fileUrl: any, folderName: any) {
  const response = await page.request.get(fileUrl);
  if (!response.ok()) {
    throw new Error(`Failed to download file: ${response.status()}`);
  }
  // Get the content type from response headers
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
  // Ensure the "downloads" folder exists
  if (!fs.existsSync(folderName)) {
    fs.mkdirSync(folderName);
  }
  // Save the file
  const buffer = await response.body();
  fs.writeFileSync(filePath, buffer);
  console.log(`File downloaded successfully: ${fileName}`);
}

// Validate the email in the landing page
export async function validateEmail(page: any) {
  const emailText = await page.locator("[id$=emailId]").first().textContent();
  if (emailText?.trim() !== process.env.PORTAL_EMAIL) {
    throw new Error(`Email is not matched`);
  }
}

// get element by partial id to handle dynamic ids
export async function getByPartialId(page: any, start: string, end: string) {
  return page.locator(
    `xpath=//*[starts-with(@id, '${start}') and substring(@id, string-length(@id) - string-length('${end}') + 1) = '${end}']`
  );
}

// Select form and validate details, then click on 'Create New'
export async function selectForm(
  page: any,
  excontainerid: string,
  extitleid: string,
  exdescriptionid: string,
  excreatenewid: string,
  formName: string,
  exdescription: string
) {
  const container = await getByPartialId(
    page,
    excontainerid.substring(0, 21),
    excontainerid.substring(excontainerid.length - 25)
  );
  await container.scrollIntoViewIfNeeded();
  await container.waitFor({ state: "visible" });
  const exNameElement = container.getByText(formName);
  const exDescriptionElement = container.getByText(exdescription);
  if (!(await exNameElement.isVisible())) {
    throw new Error(
      `Expected element with text "${formName}" to be visible, but it is not.`
    );
  }
  if (!(await exDescriptionElement.isVisible())) {
    throw new Error(
      `Expected element with text "${exdescription}" to be visible, but it is not.`
    );
  }
  await container.getByText(excreatenewid).click();
}

// Validate the URL
export async function validateUrl(page: any, expectedUrl: string) {
  await page.waitForURL(expectedUrl, { timeout: 200000 });
  const currentUrl = page.url();
  if (currentUrl !== expectedUrl) {
    throw new Error(`Expected URL: ${expectedUrl}, but got: ${currentUrl}`);
  }
}

// Click on an element
export async function clickElement(page: any, selector: any) {
  await page.locator(selector).click();
}

// Click on an XPath element
export async function clickXpathElement(page: any, xpathSelector: any) {
  const element = page.locator(xpathSelector);
  await element.waitFor({ state: "visible" });
  await element.click();
}

// Close popup if present
export async function closePopupIfPresent(
  page: any,
  popupSelector: any,
  closeButtonSelector: any
) {
  await page.waitForTimeout(3000);
  const popup = page.locator(popupSelector).first();
  if (await popup.isVisible()) {
    await page.locator(closeButtonSelector).click();
  } else {
    console.log("No popup found");
  }
}

// Validate status and TRN
export async function validateStatusAndTRN(
  page: any,
  status: string,
  trn: string
) {
  const statusText = await page
    .locator("(//td[@data-sap-ui-column='__column123'])[4]")
    .textContent();
  if (statusText?.trim() !== status) {
    throw new Error(`Expected status: ${status}, but got: ${statusText}`);
  }
  const trnText = await page
    .locator("(//td[@data-sap-ui-column='__column124'])[4]")
    .textContent();
  if (trnText?.trim() !== trn) {
    throw new Error(`Expected TRN: ${trn}, but got: ${trnText}`);
  }
}

// Input field
export async function inputField(page: any, selector: any, inputValue: any) {
  const inputElement = page.locator(selector);
  await inputElement.fill(inputValue);
  await inputElement.press("Enter");
  await page.waitForTimeout(1500);
}

// Input date
export async function inputDate(page: any, selector: any, inputValue: any) {
  function isValidFormattedDate(date: string): boolean {
    const datePattern = /^\d{2}\/\d{2}\/\d{4}$/;
    return datePattern.test(date);
  }
  function formatDate(dateStr: string): string {
    if (isValidFormattedDate(dateStr)) {
      return dateStr; // If already in correct format, return as is
    }
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      console.error("Invalid date format:", dateStr);
      return "Invalid Date";
    }
    // Format date as dd/mm/yyyy
    return date.toLocaleDateString("en-GB"); // "22/01/2025"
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

// Upload file
export async function uploadingFile(
  page: any,
  inputSelector: any,
  filePath: any
) {
  await page.waitForTimeout(5000);
  await page.locator(inputSelector).setInputFiles(filePath);
  await page.waitForTimeout(5000);
}

// Select from dropdown
export async function selectFromDropdown(
  page: any,
  dropdownSelector: any,
  value: any
) {
  await page.locator(dropdownSelector).locator(`text=${value}`).click();
  await page.keyboard.press("Enter");
  page.waitForTimeout(3000);
}

// Select from dropdown 203B
export async function selectFromDropdown203B(
  page: any,
  dropdownSelector: any,
  value: any
) {
  await page
    .locator(dropdownSelector)
    .locator(`text="${value}"`, { exact: true })
    .click();

  await page.keyboard.press("Enter");
  page.waitForTimeout(3000);
}

// Login to FTA portal
export async function loginFTA(page: any, data: any) {
  await page.goto(data.Values.url);
  await page.locator(data.LocatorsPath.emailInputField_id).click();
  await page
    .locator(data.LocatorsPath.emailInputField_id)
    .fill(process.env.PORTAL_EMAIL);
  await page
    .locator(data.LocatorsPath.passwordInputField_id)
    .fill(process.env.PORTAL_PASSWORD);
  await page.waitForTimeout(5000);
  await page.locator(data.LocatorsPath.captcha_element_id).click();
  const worker = await createWorker();
  await page.locator(data.LocatorsPath.captcha_element_id).screenshot({ path: "captcha.png" });
  const {
    data: { text },
  } = await worker.recognize("captcha.png");
  await page
    .getByRole("textbox", { name: "Enter security code" })
    .fill(text.trim());
  await worker.terminate();
  await page.getByRole("button", { name: "Login" }).click();
  // Delete the captcha image file
  if (fs.existsSync("captcha.png")) {
    fs.unlinkSync("captcha.png");
    console.log("Captcha image file deleted successfully");
  } else {
    console.log("Captcha image file not found");
  }
}

// Select option based on value
export async function selectOptionBasedOnValue(
  page: any,
  value: any,
  shipmentid: any
) {
  if (value.toLowerCase() === "yes") {
    await page.locator("xxxxxxxxxx").click();
    await page.locator("xxxxxxxxxx").fill(shipmentid);
  } else {
    await page.locator("xxxxxxxxxx").click();
  }
}

// Upload document proof
export async function uploadDocumentProof(page: any, path: any) {
  await page.locator("xxxxxxxxxx").click();
  await page.setInputFiles("xxxxxxxxxx", path);
  await page.waitForTimeout(5000);
  await page.locator("xxxxxxxxxx").first().click();
  await page.waitForTimeout(5000);
  await page.getByRole("button", { name: "OK" }).click();
}

// scroll to view
export async function scrollToView(page: any, locatorValue: any) {
  try {
    const element = page.locator(locatorValue);
    await element.scrollIntoViewIfNeeded();
    const isVisible = await element.isVisible();
    if (!isVisible) {
      throw new Error(`Expected element to be visible, but it is not.`);
    }
  } catch (error) {
    console.log("Error in scrollToView command:", error);
  }
}

export async function uploadFile(
  page: any,
  addButtonSelector: any,
  fileNames: any,
  okButtonSelector1: any,
  okButtonSelector2: any
) {
  // Define allowed file extensions
  const allowedExtensions = ["pdf", "jpg", "jpeg", "png"];

  // Check if file count exceeds the allowed limit
  if (fileNames.length > 10) {
    console.log("Not allowed to upload more than 10 files");
    return; // Stop execution if more than 10 files are provided
  }

  // Iterate over each file name and perform the upload sequence
  for (const fileName of fileNames) {
    // Extract file extension and convert to lowercase
    const extension = fileName.split(".").pop().toLowerCase();

    // Check if the file extension is allowed
    if (!allowedExtensions.includes(extension)) {
      console.log(`File format not allowed for file: ${fileName}`);
      continue; // Skip uploading this file
    }

    // Click the "Add" button
    await page.locator(addButtonSelector).click();

    const fileInput = page.locator("xxxxxxxxxx");
    await fileInput.setInputFiles(fileName);

    // Click the "OK" buttons after each file upload
    await page.locator(`xpath=${okButtonSelector1}`).click();
    await page.locator(okButtonSelector2).click();

  }
}

// validate input value
async function validateInputValue(
  page: any,
  selector: string,
  expectedValue: string
) {
  const inputValue = await page.locator(selector).first().inputValue();
  if (inputValue !== expectedValue) {
    throw new Error(
      `Expected value for ${selector}: ${expectedValue}, but got: ${inputValue}`
    );
  }
}

export async function validateOriginDZDetails(page: any, data: any) {
  await page
    .locator("xxxxxxxxxx")
    .first()
    .waitFor({ state: "visible" });
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.nameOfthe_dz_value
  );
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.nameOfthe_dz_arbic_value
  );
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.warehouse_regist_number
  );
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.nameof_warehouse_keeper_value
  );
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.nameof_warehouse_keeper_arbic_value
  );
}

export async function validateDZDetails_ex202Argdz(page: any, data: any) {
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.nameOfthe_dz_value
  );
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.nameOfthe_dz_arbic_value
  );
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.warehouse_regist_number
  );
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.nameof_warehouse_keeper_value
  );
  await validateInputValue(
    page,
    "xxxxxxxxxx",
    data.locators_ex.nameof_warehouse_keeper_arbic_value
  );
}

// export async function validateDZDetails(page: any, data: any) {
//   await validateInputValue(
//     page,
//     "#_BIID_C_DZ_NAME_EN_input-inner",
//     data.locators_ex.nameOfthe_dz_value
//   );
//   await validateInputValue(
//     page,
//     "#_BIID_C_DZ_NAME_AR_input-inner",
//     data.locators_ex.nameOfthe_dz_arbic_value
//   );
//   await validateInputValue(
//     page,
//     "#_BIID_C_WHK_NO_input-inner",
//     data.locators_ex.warehouse_regist_number
//   );
//   await validateInputValue(
//     page,
//     "#_BIID_C_WHK_NAME_EN_input-inner",
//     data.locators_ex.nameof_warehouse_keeper_value
//   );
//   await validateInputValue(
//     page,
//     "#_BIID_C_WHK_NAME_AR_input-inner",
//     data.locators_ex.nameof_warehouse_keeper_arbic_value
//   );
// }
// //Destinated designated zone validation
// export async function validateDestinationDZDetails(page: any, data: any) {
//   await page
//     .locator("#_BIID_C_DZ_NAME_EN_input-inner")
//     .first()
//     .waitFor({ state: "visible" });

//   await validateInputValue(
//     page,
//     "#_BIID_C_DZ_NAME_EN_input-inner",
//     data.locators_ex.nameOfthe_dest_dz_value
//   );
//   await validateInputValue(
//     page,
//     "#_BIID_C_DZ_NAME_AR_input-inner",
//     data.locators_ex.nameOfthe_dest_dz_arbic_value
//   );
//   await validateInputValue(
//     page,
//     "#_BIID_C_WHK_NO_input-inner",
//     data.locators_ex.warehouse_dest_regist_number
//   );
//   await validateInputValue(
//     page,
//     "#_BIID_C_WHK_NAME_EN_input-inner",
//     data.locators_ex.nameof_dest_warehouse_keeper_value
//   );
//   await validateInputValue(
//     page,
//     "#_BIID_C_WHK_NAME_AR_input-inner",
//     data.locators_ex.nameof_dest_warehouse_keeper_arbic_value
//   );
// }
//alpf
export async function optionBasedOnValue(page: any, value: any, trn: any) {
  if (value.toLowerCase() === "yes" || value.toLowerCase() === "true") {
    await page.locator("xxxxxxxxxx").click();
    await page.locator("xxxxxxxxxx").fill(trn);
    await page.locator("xxxxxxxxxx").click();
  } else if (value.toLowerCase() !== "yes" || value.toLowerCase() !== "true") {
    await page.locator("xxxxxxxxxx").click();
  }
}

//stockpile
export async function optionBasedValue(
  page: any,
  value: any,
  path: any,
  data: any
) {
  if (["Yes", "yes", "True", "true"].includes(value)) {
    await page.locator("xxxxxxxxxx").click();
    // Download the Excel template
    await page.locator(data.locators_ex.EX_download_id).click();
    // Upload the file
    await page.setInputFiles(data.locators_ex.EX_upload_id, path);
  } else if (["No", "no", "False", "false"].includes(value)) {
    await page.locator("xxxxxxxxxx").click();
  }
}

// Yes or no for IMPORT in formE
export async function optionsForImport(
  page: any,
  ans: any,
  zoneNumber: any,
  Shipmentid: any
) {
  if (ans.toLowerCase() === "yes" || ans.toLowerCase() === "true") {
    await page
      .locator("xxxxxxxxxx")
      .click({ force: true });
    await page.locator("xxxxxxxxxx").fill(Shipmentid);
    await page.locator("xxxxxxxxxx").fill(zoneNumber);
  } else if (ans.toLowerCase() !== "yes" || ans.toLowerCase() !== "true") {
    await page
      .locator("xxxxxxxxxx")
      .click({ force: true });
    await page.locator("xxxxxxxxxx").fill(zoneNumber);
  }
}

