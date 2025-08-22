import { createHashRouter } from "react-router-dom";
import ExciseDashboard from "@/pages/Dashboard/Excise/ExciseDashboard";
import ExciseList from "@/pages/ExciseModule/Excise/ExciseList";
import ForgotConfirmPassword from "@/pages/ForgotPassword/ForgotConfirmPassword";
import ForgotPassword from "@/pages/ForgotPassword/ForgotPassword";
import ForgotPasswordVerify from "@/pages/ForgotPassword/ForgotPasswordVerify";
import AuthLayout from "@/pages/Layout/AuthLayout/AuthLayout";
import ExciseLayout from "@/pages/Layout/ExciseLayout/ExciseLayout";
import Login from "@/pages/Login/Login";
import Error from "@/pages/Error/Error";
import AppContextProvider from "../../contexts/AppContextProvider";

import { 
  exciseLoader,
  loginLoader,
} from "../loaders";



export const Routes = createHashRouter([
  {
    path: "/",
    element: <AuthLayout />,
    errorElement: <Error />,
    children: [
      { index: true, element: <Login /> },
      { path: "login", element: <Login />, loader: loginLoader },
      { path: "forgot_password", element: <ForgotPassword /> },
      {
        path: "forgot_password/verify/:validationId",
        element: <ForgotPasswordVerify />,
      },
      {
        path: "forgot_password/confirm_password/:validationId",
        element: <ForgotConfirmPassword />,
      },
    ],
  },
 
  
  {
    path: "/excise-dashboard",
    element: (
      <AppContextProvider>
        <ExciseLayout />
      </AppContextProvider>
    ),
    loader: exciseLoader,
    errorElement: <Error />,
    children: [
      {
        errorElement: <Error />,
        children: [
          {
            index: true,
            element: <ExciseDashboard />,
          },
          {
            path: "view-all-excises",
            element: <ExciseList />,
          },
          /* {
            path: "view-all-excises/excise-details/:name",
            element: <PreviewExcise />,
          }, */
         
        ],
      },
    ],
  },
 
]);
