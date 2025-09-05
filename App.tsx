import Sidebar, { SidebarItem } from "./components/sidebar";
import { Files, Home, MessageSquare, Settings } from "lucide-react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Homi from "./components/home";
import Sett from "./components/setting";
import Jett from "./components/Abg";
import DocumentWriter from "./components/DocumentWriter";
import { useState } from "react";

export default function App() {
  const [expanded, setExpanded] = useState(true);

  return (
    <Router>
      <div className="flex h-screen">
        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 h-screen transition-all duration-300 ${
            expanded ? "w-64" : "w-20"
          }`}
        >
          <Sidebar expanded={expanded} setExpanded={setExpanded}>
            <Link to="/yoyo">
              <SidebarItem icon={<Home size={20} />} text="Home" />
            </Link>

            <Link to="/slide">
              <SidebarItem icon={<MessageSquare size={20} />} text="Tab 2" />
            </Link>

            <Link to="/setting">
              <SidebarItem icon={<Settings size={20} />} text="Settings" />
            </Link>

            <Link to="/Abg">
              <SidebarItem icon={<Files size={20} />} text="ABG App Store" />
            </Link>
          </Sidebar>
        </div>

        {/* Main Content */}
        <main
          className={`flex-1 overflow-y-auto bg-white text-black transition-all duration-300 ${
            expanded ? "ml-64" : "ml-20"
          }`}
        >
          <Routes>
            <Route path="/yoyo" element={<Homi />} />
            <Route path="/slide" element={<DocumentWriter />} />
            <Route path="/setting" element={<Sett />} />
            <Route path="/Abg" element={<Jett />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
