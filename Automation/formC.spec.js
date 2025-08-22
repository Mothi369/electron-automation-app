import { test, expect } from '@playwright/test';
import PlaywrightUtils from '../utils/playwrightUtils.js';
import commonData from '../test-data/common.json' assert { type: 'json' };
import formCData from '../test-data/ex201reim.json' assert { type: 'json' };
const data = { ...commonData, ...formCData };

test('Automating EX201 - Release from Designated Zone (Requiring Customs Clearance)', async ({ page }) => {
  const utils = new PlaywrightUtils(page);
  await utils.login(page, data);
  await utils.validateUrl(page, data.Values.land_url);
  await utils.validateEmail(page);
  await utils.clickXpathElement(page, data.LocatorsPath.taxableProfileButton_xpath);
  await utils.closePopupIfPresent(page, data.LocatorsPath.PopUp_Selector, data.LocatorsPath.PopUp_Accept);

  await utils.clickXpathElement(page, data.LocatorsPath.exciseTax_xpath);
  await utils.closePopupIfPresent(page, data.LocatorsPath.PopUp_Selector, data.LocatorsPath.PopUp_Accept);

  await utils.selectForm(page,
    data.locators_formC.formC_container_id,
    data.locators_formC.formC_title_id,
    data.locators_formC.formC_description_id,
    data.locators_ex.EX_createNew_id,
    "EX201",
    data.EntryValues.formC_Description
  );

  await utils.validateUrl(page, data.EntryValues.formC_url);

  await utils.clickElement(page, data.locators_ex.EX_checkbox_id);
  await utils.clickXpathElement(page, data.locators_ex.EX_Start_xpath);

  await utils.clickElement(page, data.locators_formC.formC_reim_id);
  await utils.selectingDate(page, data.locators_ex.EX_date_id, data.EntryValues.formC_date);

  await utils.clickElement(page, data.locators_ex.EX_emirates_DropDown_id);
  await utils.selectFromDropdown(page, data.locators_ex.EX_emirates_list_id, data.EntryValues.formC_emirates);

  await utils.clickElement(page, data.locators_ex.EX_Port_DropDown_id);
  await utils.selectFromDropdown(page, data.locators_ex.EX_port_list_id, data.EntryValues.formC_port);

  await utils.clickXpathElement(page, data.locators_ex.EX_next_xpath);
  await utils.uploadingFile(page, data.locators_ex.EX_upload_id, data.EntryValues.formC_filePath);
});

