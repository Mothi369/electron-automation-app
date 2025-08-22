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
  validateTRNandName,
  inputDate,
} from "../utils/methods";
import commonData from "../test-data/common.json" assert { type: "json" };
import formCData from "../test-data/ex201reim.json" assert { type: "json" };
const data = { ...commonData, ...formCData };
dotenv.config();

export async function formCLogin(exciseForm: any) {
  console.log("formCLogin--", exciseForm);
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(200000);
  try {
    //download file
    await downloadFile(page, exciseForm.ftaFileUrls[0], "formCData");
    await loginFTA(page, data);
    await validateUrl(page, data.Values.land_url);
    await validateEmail(page);
    await clickXpathElement(page, data.LocatorsPath.taxableProfileButton_xpath);
    await closePopupIfPresent(
      page,
      data.LocatorsPath.PopUp_Selector,
      data.LocatorsPath.PopUp_Accept
    );
    await clickXpathElement(page, data.LocatorsPath.exciseTax_xpath);
    await selectForm(
      page,
      data.locators_formC.formC_container_id,
      data.locators_formC.formC_title_id,
      data.locators_formC.formC_description_id,
      data.locators_ex.EX_createNew_id,
      "EX201",
      data.EntryValues.formC_Description
    );
    await validateUrl(page, data.EntryValues.formC_url);
    await clickElement(page, data.locators_ex.EX_checkbox_id);
    await clickXpathElement(page, data.locators_ex.EX_Start_xpath);
    await validateTRNandName(page, data.Values.TRN, data.Values.name);
    await clickElement(page, data.locators_formC.formC_reim_id);
    await inputDate(
      page,
      data.locators_ex.EX_date_id,
      //data.EntryValues.formC_date
      exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "expected_date_of_import"
      )?.value
      // exciseForm.templateData.mappedData[5].value
    );
    await clickElement(page, data.locators_ex.EX_emirates_DropDown_id);
    await selectFromDropdown(
      page,
      data.locators_ex.EX_emirates_list_id,
      // data.EntryValues.formC_emirates
       exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "emirate_of_import"
      )?.value
      //exciseForm.templateData.mappedData[4].value
    );
    await clickElement(page, data.locators_ex.EX_Port_DropDown_id);
    await selectFromDropdown(
      page,
      data.locators_ex.EX_port_list_id,
      //data.EntryValues.formC_port
      exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "port_of_entry"
      )?.value
      // exciseForm.templateData.mappedData[7].value
    );
    await clickXpathElement(page, data.locators_ex.EX_next_xpath);
    await uploadingFile(
      page,
      data.locators_ex.EX_upload_id,
      data.EntryValues.formC_filePath
    );
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    await browser.close();
  }
}
