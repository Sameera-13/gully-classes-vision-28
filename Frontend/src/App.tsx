import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import OurWork from "./pages/OurWork";
import Partners from "./pages/Partners";
import Gallery from "./pages/Gallery";
import GetInvolved from "./pages/GetInvolved";
import Internship from "./pages/Internship";
import Donate from "./pages/Donate";
import Contact from "./pages/Contact";
import Team from "./pages/Team";
import Finance from "./pages/Finance";
import Legal from "./pages/Legal"; // Keeping order
import MediaCoverage from "./pages/MediaCoverage";
import AnnualReport from "./pages/AnnualReport";
import Awards from "./pages/Awards";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/our-work" element={<OurWork />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/media-coverage" element={<MediaCoverage />} />
          <Route path="/annual-report" element={<AnnualReport />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/volunteer" element={<GetInvolved />} />
          <Route path="/internship" element={<Internship />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
