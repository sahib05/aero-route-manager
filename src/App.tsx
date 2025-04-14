
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AirlineProvider } from "./contexts/AirlineContext";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Airlines from "./pages/Airlines";
import Airplanes from "./pages/Airplanes";
import Airports from "./pages/Airports";
import People from "./pages/People";
import Flights from "./pages/Flights";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AirlineProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <Layout>
                  <Dashboard />
                </Layout>
              }
            />
            <Route
              path="/airlines"
              element={
                <Layout>
                  <Airlines />
                </Layout>
              }
            />
            <Route
              path="/airplanes"
              element={
                <Layout>
                  <Airplanes />
                </Layout>
              }
            />
            <Route
              path="/airports"
              element={
                <Layout>
                  <Airports />
                </Layout>
              }
            />
            <Route
              path="/people"
              element={
                <Layout>
                  <People />
                </Layout>
              }
            />
            <Route
              path="/flights"
              element={
                <Layout>
                  <Flights />
                </Layout>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AirlineProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
