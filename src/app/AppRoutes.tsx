import { Routes, Route } from "react-router-dom";
import Login from "../features/auth/pages/Login";
import Home from "./pages/Home";
import ProtectedRoute from "./ProtectedRoute";
import { ThemeProvider } from "../shared/components/themes/theme-provider";
import AppShell from "../shared/components/layout/app-shell";
import SecondPage from "@/app/pages/SecondPage";
import Signup from "../features/auth/pages/Signup";
import ProductsPage from "@/features/products/pages/ProductsPage";
import CartPage from "@/features/cart/pages/CartPage";
//import i18next from "i18next";
import { useTranslation } from "react-i18next";
export default function AppRoutes() {
  useTranslation();
  // useEffect(() => {
  //   i18n.changeLanguage("ar");
  // }, []);
  // يمكنك تغيير "en" إلى اللغة التي تريدها

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Routes>
        <Route path="/signup" element={<Signup />} />

        <Route path="/login" element={<Login />} />

        <Route path="/" element={<AppShell />}>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          {/* Add more routes here as needed */}
          <Route
            path="second"
            element={
              <ProtectedRoute>
                <SecondPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="products"
            element={
              <ProtectedRoute>
                <ProductsPage />
              </ProtectedRoute>
            }
          />
          <Route path="/cart" element={<CartPage />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

//export default AppRoutes;
