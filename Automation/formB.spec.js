import { test, expect } from '@playwright/test';
import PlaywrightUtils from '../utils/playwrightUtils';
import commonData from '../test-data/common.json' assert { type: 'json' };
import formBData from '../test-data/ex201im.json' assert { type: 'json' };
const data = { ...commonData, ...formBData };


test('Automating EX201 - Import ', async ({ page }) => {
  const utils = new PlaywrightUtils(page);
  await utils.login(page, data);
  await utils.validateUrl(page, data.Values.land_url);
  await utils.validateEmail(page);
  await utils.clickXpathElement(page, data.LocatorsPath.taxableProfileButton_xpath);
  await utils.closePopupIfPresent(page, data.LocatorsPath.PopUp_Selector, data.LocatorsPath.PopUp_Accept);

  await utils.clickXpathElement(page, data.LocatorsPath.exciseTax_xpath);
  //select 201
  await utils.selectForm(page,
    data.locators_formB.formB_container_id,
    data.locators_formB.formB_title_id,
    data.locators_formB.formB_description_id,
    data.locators_ex.EX_createNew_id,
    "EX201",
    data.EntryValues.formB_Description
  );
  //
  await utils.validateUrl(page, data.EntryValues.formB_url);



  // Click on the checkbox
  await utils.clickElement(page, data.locators_ex.EX_checkbox_id);

  // Click on the start button to begin the process
  await utils.clickXpathElement(page, data.locators_ex.EX_Start_xpath);

  // Validate TRN and Name
  // await utils.validateStatusAndTRN(page, data.Values.TRN, data.Values.name);

  // Selecting Emirate of Import
  await utils.clickElement(page, data.locators_ex.EX_emirates_DropDown_id);
  await utils.selectFromDropdown(page, data.locators_ex.EX_emirates_list_id, data.EntryValues.formB_emirates);

  // Input date
  await utils.inputField(page, data.locators_ex.EX_date_id, data.EntryValues.formB_date);


  // Click on "import" radio button
  await utils.clickXpathElement(page, data.locators_formB.formB_import_id);
  // await utils.clickElement(page, data.locators_formB.formB_import_id);



  // Selecting Port of Entry
  await utils.clickElement(page, data.locators_ex.EX_Port_DropDown_id);
  await utils.selectFromDropdown(page, data.locators_ex.EX_port_list_id, data.EntryValues.formB_port);

  // Selecting option for "Are the imported goods DTS goods?" If yes, enter shipment ID
  await utils.selectOptionBasedOnValue(page, "no", "");

  // Clicking on next button
  await utils.clickXpathElement(page, data.locators_ex.EX_next_xpath);

  // Download the Excel template (uncomment if needed)
  // await utils.clickElement(page, data.locators_ex.EX_download_id);

  // Upload the file
  await utils.uploadingFile(page, data.locators_ex.EX_upload_id, data.EntryValues.formB_filePath);





});
