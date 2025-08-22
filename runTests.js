const { execSync } = require("child_process");
const data = require("./test-data/Response.json");

const testMapping = {
    "formA": "./Automation/formA.spec.js",
    "formB": "./Automation/formB.spec.js",
    "formC": "./Automation/formC.spec.js",
    "formD": "./Automation/formD.spec.js",
    "formE": "./Automation/formE.spec.js",
    "formF": "./Automation/formF.spec.js",
};

const value = data.formName;

if (value && testMapping[value]) {
    console.log(`Running test file: ${testMapping[value]}`);
    execSync(`npx playwright test ${testMapping[value]} --headed`, { stdio: "inherit" });
} else {
    console.log("No matching test case found or formName is missing.");
}
