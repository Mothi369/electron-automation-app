
 export function formatExciseForm(form: string) {
   return form
     .toLowerCase()
     .replace(/\s+/g, "")
     .replace(/[^a-zA-Z0-9]/g, "");
 }
 //Form names
export function formatFormName(formName: string): string {
  const mapping: Record<string, string> = {
    ex201import: "Ex201 Import",
    ex201releasefromdesignatedzone: "Ex201 Release From Designated Zone",
    ex201importoreexport: "Ex201 Import to Re-export",
    ex202areleasegoodsfromdesignatedzone:
      "Ex202A Release Goods From DZ Into Free Circulation",
    ex202aconsumptionofgoodswithinadz:
      "Ex202A Consumption of Goo  ds Within DZ",
    ex202aentergoodsintoadesignatedzone:
      "Ex202A Enter Goods Into a Designated Zone",
    ex202atransfergoodstoanotherdz: "Ex202A Transfer Goods To Another DZ",
    ex202atransfergoodsforexportfromadz:
      "Ex202A Transfer Goods For Export From a DZ",
    ex202aproductionwithindz: "Ex202A Production Within DZ",
    ex202bproducerdeclaration: "Ex202B Producer Declaration",
    ex202aimporttodznocustomcheckimport: "Ex202A Import To DZ - Import",
    ex202aimporttodznocustomcheckimporttoreexport:
      "Ex202A Import To DZ - Import To Re-Export",
  };
  // Return the mapped value or capitalize the string as a fallback
  return mapping[formName] || formName.replace(/([a-z])([A-Z])/g, "$1 $2");
}