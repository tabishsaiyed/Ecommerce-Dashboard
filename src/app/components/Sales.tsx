import React from "react";
import Dropdown, { DropdownItem } from "./ui/Dropdown";

export default function Sales() {
  return (
    <div className="grow bg-white p-2 rounded-xl shadow-xl">
      <div className="flex justify-between">
        <p className="font-semibold">Sales target</p>
        <Dropdown
          trigger={
            <button className="bg-gray-50 rounded-md p-1">Monthly</button>
          }
        >
          <DropdownItem>Weekly</DropdownItem>
          <DropdownItem>Yearly</DropdownItem>
        </Dropdown>
      </div>
      <div className="flex flex-col">
        <span>
          {" "}
          <span className="text-xl font-bold">1.3K</span>/ 1.8K Units
        </span>
        <span className="text-xs">Made this month year</span>
      </div>
    </div>
  );
}
