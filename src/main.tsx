import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import './index.css'
import { RouterProvider } from "react-router-dom";
import { Routes } from "./browserRoutes/Routes/userPotalRoutes";
import './demos/ipc'
// If you want use Node.js, the`nodeIntegration` needs to be enabled in the Main process.
// import './demos/node'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
   <QueryClientProvider client={queryClient}>
      <RouterProvider router={Routes} />
    </QueryClientProvider> 
  {/*   <App/> */}
   
  </React.StrictMode>
);

postMessage({ payload: 'removeLoading' }, '*')
