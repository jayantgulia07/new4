import Sidebar from "./sidebar";
import Jett from "./Abg.tsx";

export default function AppLayout() {
  return (
    <div className="flex h-screen">
      {/* Sidebar (Fixed left) */}
      <div className="fixed top-0 left-0 h-screen w-64">
        <Sidebar>
          {/* SidebarItem yaha daloge */}
        </Sidebar>
      </div>

      {/* Right side content (Scrollable) */}
      <div className="ml-64 flex-1 overflow-y-auto">
        <Jett />
      </div>
    </div>
  );
}
