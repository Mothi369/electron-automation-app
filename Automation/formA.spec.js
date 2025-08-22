import { test, expect } from '@playwright/test';
import PlaywrightUtils from '../electron/main/utils/playwrightUtils.js';
import commonData from '../test-data/common.json' assert { type: 'json' };
import formAData from '../test-data/ex201dz.json' assert { type: 'json' };
const data = { ...commonData, ...formAData };

test('Automating form A', async ({ page }) => {
  const utils = new PlaywrightUtils(page);
  await utils.login(page, data);
  await utils.validateUrl(page, data.Values.land_url);
  await utils.validateEmail(page);
  await utils.clickXpathElement(page, data.LocatorsPath.profileButton_xpath);
  await utils.closePopupIfPresent(page, data.LocatorsPath.PopUp_Selector, data.LocatorsPath.PopUp_Accept);

  await utils.clickXpathElement(page, data.LocatorsPath.Tax_xpath);
  await utils.closePopupIfPresent(page, data.LocatorsPath.PopUp_Selector, data.LocatorsPath.PopUp_Accept);

  await utils.selectForm(page,
    data.locators_formA.formA_container_id,
    data.locators_formA.formA_title_id,
    data.locators_formA.formA_description_id,
    data.locators_ex.EX_createNew_id,
    "formA",
    data.EntryValues.formA_Description
  );

  await utils.validateUrl(page, data.EntryValues.formA_url);

  await utils.clickElement(page, data.locators_ex.EX_checkbox_id);
  await utils.clickXpathElement(page, data.locators_ex.EX_Start_xpath);


  await utils.clickElement(page, data.locators_ex.EX_emirates_DropDown_id);
  await utils.selectFromDropdown(page, data.locators_ex.EX_emirates_list_id, data.EntryValues.formA_emirates);

  await utils.selectingDate(page, data.locators_ex.EX_date_id, data.EntryValues.formA_date);

  await utils.clickElement(page, data.locators_formA.formA_DZ_id);
  await utils.inputField(page, data.locators_ex.EX_zone_id, data.EntryValues.formA_zone_number);
  await utils.clickXpathElement(page, data.locators_ex.Ex_validate_xpath);
  await page.waitForTimeout(5000);
  // await utils.validateDZDetails(page);
  await utils.clickXpathElement(page, data.locators_ex.EX_next_xpath);

  await utils.uploadingFile(page, data.locators_ex.EX_upload_id, data.EntryValues.formA_filePath);
});