import { X, LogOut } from "lucide-react";
import { NavLink } from "react-router-dom";
import { sidebarMenu } from "./sidebarMenu";

export default function MobileSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity
        ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />

      {/* DRAWER */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50
        transform transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* HEADER */}
        <div className="h-[72px] flex items-center justify-between px-4 border-b">
          <span className="text-green-600 font-bold text-lg">
            Dream Deal
          </span>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        {/* MENU */}
        <nav className="mt-4">
          {sidebarMenu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3
                ${isActive ? "bg-green-50 text-green-600" : "text-gray-600"}`
              }
            >
              <item.icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* LOGOUT */}
        <div className="absolute bottom-6 w-full px-5">
          <button className="flex items-center gap-3 text-red-500">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
