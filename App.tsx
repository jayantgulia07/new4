import Sidebar, { SidebarItem } from "./components/sidebar";
import { Files, Home, MessageSquare, Settings,  } from "lucide-react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Homi from "./components/home";
import Sett from "./components/setting";
import Jett from "./components/Abg";
import DocumentWriter from "./components/DocumentWriter"; 


export default function App() {
  return (
    <Router>
      <div className="flex">
        {/* Sidebar */}
        <Sidebar>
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
          <SidebarItem icon={<Files size={20} />} text="ABG app Store" />
          </Link>
        

        </Sidebar>

        {/* Main Content */}
        <main className="flex-1 relative overflow-auto bg-white text-black ">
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
