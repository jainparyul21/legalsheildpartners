import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import Layout from "@/components/Layout";
import DisclaimerModal from "@/components/DisclaimerModal";

import Home from "@/pages/Home";
import About from "@/pages/About";
import PracticeAreas from "@/pages/PracticeAreas";
import Team from "@/pages/Team";
import Locations from "@/pages/Locations";
import Contact from "@/pages/Contact";
import AdminLogin from "@/pages/AdminLogin";
import AdminDashboard from "@/pages/AdminDashboard";

function PublicShell({ children }) {
  return (
    <>
      <DisclaimerModal />
      <Layout>{children}</Layout>
    </>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Toaster position="bottom-right" theme="light" />
        <Routes>
          <Route path="/" element={<PublicShell><Home /></PublicShell>} />
          <Route path="/about" element={<PublicShell><About /></PublicShell>} />
          <Route path="/practice-areas" element={<PublicShell><PracticeAreas /></PublicShell>} />
          <Route path="/team" element={<PublicShell><Team /></PublicShell>} />
          <Route path="/locations" element={<PublicShell><Locations /></PublicShell>} />
          <Route path="/contact" element={<PublicShell><Contact /></PublicShell>} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
