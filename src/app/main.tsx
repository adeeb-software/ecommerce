import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
//import App from "./App.tsx";
import { AuthProvider } from "../features/auth/provider/AuthProvider.tsx";
import AppRoutes from "./AppRoutes.tsx";
import { CartProvider } from "../features/cart/context/CartContext.tsx";
import { Toaster } from "../shared/components/ui/sonner";
import "../i18n.ts";
import { DirectionProvider } from "../shared/components/ui/direction";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <DirectionProvider direction="rtl">
            <AppRoutes />
            <Toaster position="top-right" />
          </DirectionProvider>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
);
