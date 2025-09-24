"use client";
import React, { useState } from "react";

export default function Dropdown({
  children,
  trigger,
}: {
  children: React.ReactNode;
  trigger: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className=" relative w-fit" onClick={() => setIsOpen((prev) => !prev)}>
      {trigger}
      {isOpen && (
        <ul className="z-100 min-w-max  flex flex-col mt-2 absolute top-full right-0 rounded-lg shadow-2xl shadow-gray-700">
          {children}
        </ul>
      )}
    </div>
  );
}

export function DropdownItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="z-100 w-full flex gap-3 items px-4 py-2 rounded-lg hover:bg-gray-100 cursor-pointer">
      {children}
    </li>
  );
}
