import { ChevronFirst, ChevronLast, MoreVertical } from "lucide-react";
import logo from "../assets/logos.png";
import logoi from "../assets/logo.png";
import { createContext, useContext } from "react";

type SidebarProps = {
  children: React.ReactNode;
  expanded: boolean;
  setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
};

type SidebarItemProps = {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
};

type SidebarContextType = {
  expanded: boolean;
};

const SidebarContext = createContext<SidebarContextType | null>(null);

export default function Sidebar({ children, expanded, setExpanded }: SidebarProps) {
  return (
    <aside className="h-screen">
      <nav className="h-full flex flex-col bg-white border-r shadow-sm">
        {/* Top Logo + Collapse Button */}
        <div className="p-4 pb-2 flex justify-between items-center">
          <img
            src={logo}
            alt="Logo"
            className={`overflow-hidden transition-all duration-300 ${
              expanded ? "w-32" : "w-0"
            } h-10`}
          />

          <button
            onClick={() => setExpanded((curr) => !curr)}
            className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100"
          >
            {expanded ? <ChevronFirst /> : <ChevronLast />}
          </button>
        </div>

        {/* Sidebar Items */}
        <SidebarContext.Provider value={{ expanded }}>
          <ul className="flex-1 px-3">{children}</ul>
        </SidebarContext.Provider>

        {/* Bottom User Section */}
        <div className="border-t flex p-3 items-center">
          <img src={logoi} className="w-10 h-10 rounded-md" alt="User Logo" />

          {expanded && (
            <div className="flex justify-between items-center w-full ml-3">
              <div className="leading-4">
                <h4 className="font-bold">EYQ</h4>
                <span className="text-xs text-gray-600">user@in.ey.com</span>
              </div>
              <MoreVertical size={20} className="text-gray-600 cursor-pointer" />
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}

export function SidebarItem({ icon, text, active }: SidebarItemProps) {
  const context = useContext(SidebarContext);
  if (!context) throw new Error("SidebarItem must be used within Sidebar");

  const { expanded } = context;

  return (
    <li
      className={`relative flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer transition-colors group ${
        active
          ? "bg-gradient-to-tr from-indigo-200 to-indigo-100 text-indigo-900"
          : "hover:bg-indigo-50 text-gray-600"
      }`}
    >
      {icon}
      <span
        className={`overflow-hidden transition-all duration-300 ${
          expanded ? "w-52 ml-3" : "w-0"
        }`}
      >
        {text}
      </span>

      {/* Tooltip on collapse */}
      {!expanded && (
        <div
          className="absolute left-full rounded-md px-2 py-1 ml-6 
          bg-indigo-100 text-indigo-800 text-sm 
          invisible opacity-0 translate-x-3 
          transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0"
        >
          {text}
        </div>
      )}
    </li>
  );
}
