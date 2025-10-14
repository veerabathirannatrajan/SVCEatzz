import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import CustomerAuth from "./pages/CustomerAuth";
import WorkerAuth from "./pages/WorkerAuth";
import CustomerDashboard from "./pages/CustomerDashboard";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderHistory from "./pages/OrderHistory";
import WorkerDashboard from "./pages/WorkerDashboard";
import WorkerOrders from "./pages/WorkerOrders";
import EmailConfirmation from "./pages/EmailConfirmation";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/customer/auth" element={<CustomerAuth />} />
            <Route path="/worker/auth" element={<WorkerAuth />} />
            <Route path="/auth/confirm" element={<EmailConfirmation />} />
            <Route path="/customer/dashboard" element={<CustomerDashboard />} />
            <Route path="/customer/cart" element={<Cart />} />
            <Route path="/customer/checkout" element={<Checkout />} />
            <Route path="/customer/orders" element={<OrderHistory />} />
            <Route path="/worker/dashboard" element={<WorkerDashboard />} />
            <Route path="/worker/orders" element={<WorkerOrders />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
