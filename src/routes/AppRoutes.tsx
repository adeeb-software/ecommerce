import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import ProtectedRoute from "./ProtectedRoute";
import { ThemeProvider } from "@/components/themes/theme-provider";
import AppShell from "@/components/layout/app-shell";
import SecondPage from "@/pages/SecondPage";
import Signup from "../pages/Signup";
import ProductsPage from "@/pages/ProductsPage";
import CartPage from "@/pages/CartPage";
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
