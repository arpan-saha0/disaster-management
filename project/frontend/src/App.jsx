import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import FloodPage from "./pages/FloodPage";
import EarthquakePage from "./pages/EarthquakePage";
import WildfirePage from "./pages/WildfirePage";
import SatellitePage from "./pages/SatellitePage";
import SocialMediaPage from "./pages/SocialMediaPage";
import ResourcePage from "./pages/ResourcePage";
import RoutePage from "./pages/RoutePage";
import ChatbotPage from "./pages/ChatbotPage";
import GISMapPage from "./pages/GISMapPage";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/flood" element={<FloodPage />} />
          <Route path="/earthquake" element={<EarthquakePage />} />
          <Route path="/wildfire" element={<WildfirePage />} />
          <Route path="/satellite" element={<SatellitePage />} />
          <Route path="/social-media" element={<SocialMediaPage />} />
          <Route path="/resource" element={<ResourcePage />} />
          <Route path="/route" element={<RoutePage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/gis" element={<GISMapPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
