import {
  ArrowBigDown,
  DollarSign,
  EyeIcon,
  ShoppingBasket,
} from "lucide-react";
import React from "react";
import LineChart, { ChartLineInteractive } from "./LineChart";
import Dropdown, { DropdownItem } from "./ui/Dropdown";

export default function Overview() {
  return (
    <div>
      <div className="p-4 overflow-hidden flex flex-col justify-between bg-white ">
        <div className="flex justify-between">
          <p>Overview</p>
          <Dropdown
            trigger={
              <button className="bg-gray-50 rounded-md p-1">Monthly</button>
            }
          >
            <DropdownItem>Weekly</DropdownItem>
            <DropdownItem>Yearly</DropdownItem>
          </Dropdown>
        </div>

        <div className="flex gap-2 bg-gray-100 rounded-lg text-black p-2">
          <button>
            <div className="flex flex-col  text-left">
              <DollarSign
                width={20}
                className="p-1 bg-lime-200 w-fit rounded-2xl"
              />
              <span>Profit</span>
              <h3 className="text-2xl">$82,373.21</h3>
              <span>
                <span className="text-lime-400">+10%</span> from last month
              </span>
            </div>
          </button>
          <button>
            <div className="flex flex-col  text-left">
              <ShoppingBasket
                width={20}
                className="p-1 bg-blue-200 w-fit rounded-2xl"
              />
              <span>Total order</span>
              <h3 className="text-2xl">7,234</h3>
              <span>
                <span className="text-red-400">-4%</span> from last month
              </span>
            </div>
          </button>
          <button>
            <div className="flex flex-col  text-left">
              <EyeIcon className="p-1 bg-violet-200 w-fit rounded-2xl" />

              <span>Total order</span>
              <h3 className="text-2xl">7,234</h3>
              <span>
                <span className="text-red-400 ">-4%</span> from last month
              </span>
            </div>
          </button>
        </div>
      </div>
      <ChartLineInteractive />
    </div>
  );
}
