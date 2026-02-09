import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
//import App from "./App.tsx";
import { AuthProvider } from "./auth/AuthProvider.tsx";
import AppRoutes from "./routes/AppRoutes.tsx";
import { CartProvider } from "./contexts/CartContext.tsx";
import { Toaster } from "@/components/ui/sonner";
import "./i18n.ts";
import { DirectionProvider } from "@/components/ui/direction";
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
