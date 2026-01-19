import { Routes, Route } from "react-router-dom";
import AppShell from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";

// Home page component
function HomePage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to E-Commerce</h1>
      <Button>Get Started</Button>
    </div>
  );
}

// Default App component with routing
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppShell />}>
        <Route index element={<HomePage />} />
        {/* Add more routes here as needed */}
      </Route>
    </Routes>
  );
}
