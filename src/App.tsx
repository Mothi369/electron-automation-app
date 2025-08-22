import "./App.css";
import ExciseDashboard from "./exciseComponents/ExciseDashboard";
import LoginPage from "./exciseComponents/LoginComp";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import data from "../electron/main/test-data/Response.json";

// function App() {
//   const isAuthenticated = sessionStorage.getItem("authToken");
//   const runAutomation = () => {
//     /*
//    ex201import
//    ex201release
//    ex201export
//    */
//     window.electron?.openUrl(data.formName);
//   };
//   return (
//     <div className="App">
//       <h1>Electron + Vite + React</h1>
//       <button onClick={runAutomation}>Open URL..</button>
//       {/*   <Router>
//         <Routes>
//           <Route
//             path="/"
//             element={
//               isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />
//             }
//           />
//           <Route
//             path="/dashboard"
//             element={
//               isAuthenticated ? <ExciseDashboard /> : <Navigate to="/" />
//             }
//           />
//         </Routes>
//       </Router> */}
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";

function App() {
  const [selectedForms, setSelectedForms] = useState<string[]>([]);

  // Handle form selection
  const handleSelection = (event: { target: { value: any; checked: any } }) => {
    const { value, checked } = event.target;
    setSelectedForms((prev) =>
      checked ? [...prev, value] : prev.filter((item) => item !== value)
    );
  };

  const runAutomation = () => {
    if (selectedForms.length === 0) {
      alert("Please select at least one form.");
      return;
    }
    window.electron?.openUrl(selectedForms);
  };

  const formsData = [
    "ex201releasefromdesignatedzone",
    "ex201import",
    "ex201importoreexport",
    "ex202aconsumptionofgoodswithinadz",
    "ex202aimporttodznocustomcheckimport",
    "ex202aimporttodznocustomcheckimporttoreexport",
    "ex202aproductionwithindz",
    "ex202areleasegoodsfromdesignatedzone",
    "ex202atransfergoodsforexportfromadz",
    "ex202bproducerdeclaration",
    "ex203alocalpurchaseform",
    "ex203deductibleexcisetaxform",
    "ex203dstockpiledeclaration",
    "ex202aentergoodsintoadesignatedzone",
    "ex202atransfergoodstoanotherdz",
    "ex202blostanddamagedeclaration",
    "ex203ctransferofownershipwithindz",
  ];

  return (
    <div className="App">
      <h1>Electron + Vite + React</h1>
      <div>
        {formsData.map((formName) => (
          <div key={formName}>
            <input
              type="checkbox"
              value={formName}
              onChange={handleSelection}
            />
            <label>{formName}</label>
          </div>
        ))}
      </div>

      <button onClick={runAutomation}>Start Automation</button>
    </div>
  );
}

export default App;
