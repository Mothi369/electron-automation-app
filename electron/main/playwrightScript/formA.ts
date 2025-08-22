import { chromium } from "playwright";
import dotenv from "dotenv";
import {
  clickElement,
  clickXpathElement,
  closePopupIfPresent,
  inputField,
  loginFTA,
  selectForm,
  selectFromDropdown,
  downloadFile,
  uploadingFile,
  validateUrl,
  validateEmail,
  inputDate,
} from "../utils/methods";
import commonData from "../test-data/common.json" assert { type: "json" };
import formAData from "../test-data/formA.json" assert { type: "json" };
const data = { ...commonData, ...formAData };
dotenv.config();

export async function formALogin(exciseForm: any) {
  console.log("formALogin--", exciseForm);
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(200000);
  try {
    //download file
    await downloadFile(page, exciseForm.ftaFileUrls[0], "formAData");
    await loginFTA(page, data);
    await validateUrl(page, data.Values.land_url);
    await validateEmail(page);
    await clickXpathElement(page, data.LocatorsPath.profileButton_xpath);
    await closePopupIfPresent(
      page,
      data.LocatorsPath.PopUp_Selector,
      data.LocatorsPath.PopUp_Accept
    );

    await clickXpathElement(page, data.LocatorsPath.tax_xpath);
    await selectForm(
      page,
      data.locators_formA.formA_container_id,
      data.locators_formA.formA_title_id,
      data.locators_formA.formA_description_id,
      data.locators_ex.EX_createNew_id,
      "EX201",
      data.EntryValues.formA_Description
    );

    await validateUrl(page, data.EntryValues.formA_url);
    await clickElement(page, data.locators_ex.tax_checkbox_id);
    await clickXpathElement(page, data.locators_ex.tax_Start_xpath);

    await clickElement(page, data.locators_ex.tax_emirates_DropDown_id);
    await selectFromDropdown(
      page,
      data.locators_ex.tax_emirates_list_id,
      // data.EntryValues.EX201DZ_emirates
      exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "emirate_of_import"
      )?.value
      //exciseForm.templateData.mappedData[4].value
    );

    await inputDate(
      page,
      data.locators_ex.tax_date_id,
      //data.EntryValues.EX201DZ_date
      exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "expected_date_of_import"
      )?.value
      // exciseForm.templateData.mappedData[5].value
    );
    await clickElement(page, data.locators_formA.formA_DZ_id);
    await inputField(
      page,
      data.locators_ex.tax_zone_id,
      // data.EntryValues.formA_zone_number
      exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "designated_zone_number"
      )?.value
      //exciseForm.templateData.mappedData[7].value
    );
    await clickXpathElement(page, data.locators_ex.tax_validate_xpath);
    // await validateDZDetails(page, data);
    await clickXpathElement(page, data.locators_ex.tax_Start_xpath);

    await uploadingFile(
      page,
      data.locators_ex.tax_upload_id,
      data.EntryValues.formA_filePath
    );
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    await browser.close();
  }
}
