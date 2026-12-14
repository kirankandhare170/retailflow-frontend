
// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import { BrowserRouter } from 'react-router-dom'

// import App from './App'

// import { AuthProvider } from './context/AuthContext'
// import { TenantProvider } from './context/TenantContext'
// import { CartProvider } from './context/CartContext'

// import './styles/global.css'

// ReactDOM.createRoot(
//   document.getElementById('root')
// ).render(

//   <React.StrictMode>

//     <BrowserRouter>

//       <AuthProvider>

//         <TenantProvider>

//           <CartProvider>

//             <App />

//           </CartProvider>

//         </TenantProvider>

//       </AuthProvider>

//     </BrowserRouter>

//   </React.StrictMode>

// )




import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import { AuthProvider } from "./context/AuthContext";
import { TenantProvider } from "./context/TenantContext";
import { StoreProvider } from "./context/StoreContext";
import { CartProvider } from "./context/CartContext";

import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <TenantProvider>
          <StoreProvider>
            <CartProvider>
              <App />
            </CartProvider>
          </StoreProvider>
        </TenantProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
