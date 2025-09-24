import React from "react";
import Dropdown, { DropdownItem } from "./ui/Dropdown";
import { ShoppingCart, SmartphoneIcon, StoreIcon } from "lucide-react";
export default function ChannelRevenue() {
  return (
    <div className="grow bg-white rounded-xl shadow-2xl p-4">
      <div className="flex justify-between">
        <p className="font-semibold">Channel Revenue</p>
        <Dropdown
          trigger={
            <button className="bg-gray-50 rounded-md p-1">Monthly</button>
          }
        >
          <DropdownItem>Weekly</DropdownItem>
          <DropdownItem>Yearly</DropdownItem>
        </Dropdown>
      </div>
      <div>
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold">3.4%</h2>
          <div className="">
            <div className="text-xs">Growth </div>
            <div className="text-xs">Rate</div>
          </div>
        </div>
      </div>
      <div>
        {/* Progress */}
        <div className="flex items-center gap-1 mt-6">
          <div className="flex-1" >
            <div className="h-1.5 w-[28%] rounded-full bg-sky-200 dark:opacity-70"></div>
            <div className="font-bold heading-text mt-1">28%</div>
          </div>
          <div className="flex-1">
            <div className="h-1.5 w-[32%] rounded-full bg-emerald-200 dark:opacity-70"></div>
            <div className="font-bold heading-text mt-1">32%</div>
          </div>
          <div className="flex-1"  >
            <div className="h-1.5 w-[40%] rounded-full bg-orange-200 dark:opacity-70"></div>
            <div className="font-bold heading-text mt-1">40%</div>
          </div>
        </div>
      </div>
      {/* Icons */}
      <div className="flex gap-2 grow justify-around p-4 bg-gray-200/50  text-xs font-light">
        <div className="flex flex-col  gap-1 items-center ">
          <ShoppingCart className="bg-blue-300 rounded-2xl p-1" />
          <span className="font-bold">$2.9K</span>
          <span>Online store</span>
        </div>
        <div className="flex flex-col gap-1 items-center">
          <StoreIcon className="bg-green-300 rounded-2xl p-1" />
          <span className="font-bold">$2.1K</span>
          <span>Physical store</span>
        </div>
        <div className="flex flex-col gap-1 items-center">
          <SmartphoneIcon className="bg-orange-300 rounded-2xl p-1" />
          <span className="font-bold">$3.9K</span>
          <span>Social Media</span>
        </div>
      </div>
    </div>
  );
}
