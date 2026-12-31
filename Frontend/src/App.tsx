
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import About from "./pages/About";
import OurWork from "./pages/OurWork";
import Partners from "./pages/Partners";
import Gallery from "./pages/Gallery";
import GetInvolved from "./pages/GetInvolved";
import Internship from "./pages/Internship";
import Zakat from "./pages/Zakat";
import Donate from "./pages/Donate";
import Contact from "./pages/Contact";
import Team from "./pages/Team";
import Finance from "./pages/Finance";
import Legal from "./pages/Legal";
import MediaCoverage from "./pages/MediaCoverage";
import AnnualReport from "./pages/AnnualReport";
import Awards from "./pages/Awards";
import FAQ from "./pages/FAQ";
import Fundraiser from "./pages/Fundraiser";
import FundraiserManagement from "./pages/admin/FundraiserManagement";
import NotFound from "./pages/NotFound";
import SafaiYatra from "./pages/SafaiYatra";
import Sadqah from "./pages/Sadqah";
import SafaiYatraRegister from "./pages/SafaiYatraRegister";
import Login from "./pages/admin/Login";
import AdminLayout from "./components/layout/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import InternshipApplications from "./pages/admin/Internships";
import TeamManagement from "./pages/admin/TeamManagement";
import EventManagement from "./pages/admin/EventManagement";
import GalleryManagement from "./pages/admin/GalleryManagement";
import Messages from "./pages/admin/Messages";
import ProgramDetail from "./pages/ProgramDetail";
import Volunteers from "./pages/admin/Volunteers";
import Users from "./pages/admin/Users";
import Donations from "./pages/admin/Donations";
import Blog from "./pages/Blog";
import BlogPostDetail from "./pages/BlogPostDetail";
import BlogManagement from "./pages/admin/BlogManagement";
import BlogEditor from "./pages/admin/BlogEditor";
import ManualDonations from "./pages/admin/ManualDonations";
import SafaiYatraRegistrations from "./pages/admin/SafaiYatraRegistrations";
import ScrollToTop from "./components/ScrollToTop";
import QRDonorRegistration from "./pages/QRDonorRegistration";
import QRDonorProfile from "./pages/QRDonorProfile";
import QRDonorsManagement from "./pages/admin/QRDonorsManagement";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/team" element={<Team />} />
            <Route path="/awards" element={<Awards />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/our-work" element={<OurWork />} />
            <Route path="/safai-yatra" element={<SafaiYatra />} />
            <Route path="/safai-yatra/register" element={<SafaiYatraRegister />} />
            <Route path="/safai-yatra/day/:dayNumber" element={<SafaiYatraRegister />} />
            <Route path="/programs/:slug" element={<ProgramDetail />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/media-coverage" element={<MediaCoverage />} />
            <Route path="/annual-report" element={<AnnualReport />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/get-involved" element={<GetInvolved />} />
            <Route path="/volunteer" element={<GetInvolved />} />
            <Route path="/internship" element={<Internship />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/zakat" element={<Zakat />} />
            <Route path="/sadqah" element={<Sadqah />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPostDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/fundraiser" element={<Fundraiser />} />
            <Route path="/qr-registration" element={<QRDonorRegistration />} />
            <Route path="/donor-profile/:id" element={<QRDonorProfile />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="users" element={<Users />} />
              <Route path="donations" element={<Donations />} />
              <Route path="fundraiser" element={<FundraiserManagement />} />
              <Route path="manual-donations" element={<ManualDonations />} />
              <Route path="internships" element={<InternshipApplications />} />
              <Route path="team" element={<TeamManagement />} />
              <Route path="team" element={<TeamManagement />} />
              <Route path="volunteers" element={<Volunteers />} />
              <Route path="events" element={<EventManagement />} />
              <Route path="events" element={<EventManagement />} />
              <Route path="gallery" element={<GalleryManagement />} />
              <Route path="blog" element={<BlogManagement />} />
              <Route path="blog/new" element={<BlogEditor />} />
              <Route path="blog/edit/:id" element={<BlogEditor />} />
              <Route path="messages" element={<Messages />} />
              <Route path="safai-yatra" element={<SafaiYatraRegistrations />} />
              <Route path="qr-donors" element={<QRDonorsManagement />} />
            </Route>

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
