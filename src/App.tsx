import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollToTop from "@/components/ScrollToTop";

const Index = lazy(() => import("./pages/Index"));
const EventDetails = lazy(() => import("./pages/EventDetails"));
const NotFound = lazy(() => import("./pages/NotFound"));

const preloadRoutes = () => {
  import("./pages/Index");
  import("./pages/EventDetails");
  import("./pages/NotFound");
};

const PreloadRoutes = () => {
  useEffect(() => {
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(preloadRoutes)
      : window.setTimeout(preloadRoutes, 400);

    return () => {
      if (window.cancelIdleCallback) {
        window.cancelIdleCallback(idle as number);
      } else {
        window.clearTimeout(idle as number);
      }
    };
  }, []);

  return null;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <SmoothScroll>
        <BrowserRouter>
          <ScrollToTop />
          <PreloadRoutes />
          <Suspense
            fallback={
              <div className="min-h-screen bg-background flex items-center justify-center text-muted-foreground">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/event/:eventId" element={<EventDetails />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </SmoothScroll>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
