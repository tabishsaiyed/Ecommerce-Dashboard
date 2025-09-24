import { LucideOctagonMinus, MenuIcon } from "lucide-react";
import React from "react";

export default function Sidebar({ children }: { children: React.ReactNode }) {

  return (
    <aside className="w-[250px] bg-neutral-200 h-screen ">
      <nav className="h-full flex flex-col gap-2 shadow-sm ">
        <div className="flex  justify-between">
          Dashboard<MenuIcon />
        </div>
        <ul>{children}</ul>
      </nav>
    </aside>
  );
}
export function SidebarItem({ icon, content, active }) {
  return (
    <li className={`
      relative flex items-center py-2 px-3 my-1 rounded-md
       transition-colors font-medium
       ${active ? "text-blue-400" : "hover:bg-gray-400 "}
    `}>
      {icon}
      <span>{content}</span>
    </li>
  );
}
