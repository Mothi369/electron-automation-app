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
  selectOptionBasedOnValue,
  downloadFile,
  uploadingFile,
  validateUrl,
  validateEmail,
  inputDate,
} from "../utils/methods";
import commonData from "../test-data/common.json" assert { type: "json" };
import formBData from "../test-data/ex201im.json" assert { type: "json" };
const data = { ...commonData, ...formBData };
dotenv.config();

export async function formBLogin(exciseForm: any) {
  console.log("formBLogin--", exciseForm);
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(200000);
  try {
    //download file
    await downloadFile(page, exciseForm.ftaFileUrls[0], "formBData");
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
      data.locators_formB.formB_container_id,
      data.locators_formB.formB_title_id,
      data.locators_formB.formB_description_id,
      data.locators_ex.EX_createNew_id,
      "EX201",
      data.EntryValues.formB_Description
    );

    await validateUrl(page, data.EntryValues.formB_url);
    await clickElement(page, data.locators_ex.EX_checkbox_id);
    await clickXpathElement(page, data.locators_ex.EX_Start_xpath);
    await clickElement(page, data.locators_ex.EX_emirates_DropDown_id);
    await selectFromDropdown(
      page,
      data.locators_ex.EX_emirates_list_id,
      // data.EntryValues.EX201IM_emirates
      //exciseForm.templateData.mappedData[4].value
      exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "emirate_of_import"
      )?.value
    );
    await inputDate(
      page,
      data.locators_ex.EX_date_id,
      //data.EntryValues.EX201IM_date
      exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "expected_date_of_import"
      )?.value
      // exciseForm.templateData.mappedData[7].value
    );
    await clickXpathElement(page, data.locators_formB.formB_import_id);
    await clickElement(page, data.locators_ex.EX_Port_DropDown_id);
    await selectFromDropdown(
      page,
      data.locators_ex.EX_port_list_id,
      //data.EntryValues.formB_port
     exciseForm.templateData.mappedData.find((item:any) => item.key === "port_of_entry")?.value

       //exciseForm.templateData.mappedData[6].value
    );
    await selectOptionBasedOnValue(
      page,
      exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "are_the_imported_goods_dts_goods"
      )?.value,
      // exciseForm.templateData.mappedData[8].value,
      exciseForm.templateData.mappedData.find(
        (item: any) => item.key === "shipment_id"
      )?.value
      //exciseForm.templateData.mappedData[10].value
    );
    await clickXpathElement(page, data.locators_ex.EX_next_xpath);
    await uploadingFile(
      page,
      data.locators_ex.EX_upload_id,
      data.EntryValues.formB_filePath
    );
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    await browser.close();
  }
}
