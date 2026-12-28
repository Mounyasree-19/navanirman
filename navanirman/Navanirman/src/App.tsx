import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home, { OurWorkPage } from "./pages/Home";
import Advertisers from "./pages/advertiser";
import Agencies from "./pages/Agencies";
import Partners from "./pages/Patners";
import Contact from "./pages/Contact";
import MediaFormats from "./pages/MediaFormats";
import OohDoohMedia from "./pages/OohDoohMedia";
import About from "./pages/About";
import MultilevelParking from "./pages/MultilevelParking";
import FootOverBridge from "./pages/Foot Over Bridge page";
import Careers from "./pages/Careers";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-work" element={<OurWorkPage />} />
          <Route path="/advertisers" element={<Advertisers />} />
          <Route path="/agencies" element={<Agencies />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/media-formats" element={<MediaFormats />} />
          <Route path="/ooh-dooh-media" element={<OohDoohMedia />} />
          <Route path="/ooh-ddoh-media" element={<OohDoohMedia />} />
          <Route path="/oohddoh" element={<OohDoohMedia />} />
          <Route path="/multilevel-parking" element={<MultilevelParking />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/foot-over-bridges" element={<FootOverBridge />} />
          <Route path="/careers" element={<Careers />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}