import { ChartBarBigIcon } from "lucide-react";
import Navbar from "./components/Navbar";
import Sidebar, { SidebarItem } from "./components/ui/Sidebar";
import Overview from "./components/Overview";
import Sales from "./components/Sales";
import Products from "./components/Products";
import ChannelRevenue from "./components/ChannelRevenue";
import Order from "./components/Order";
import Link from "next/link";

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <main className="bg-gray-300/20 overflow-hidden   min-w-0">
        {/* <Sidebar>
            <SidebarItem icon={<ChartBarBigIcon/>} content={"Statistics" } active={false} />
            </Sidebar> */}
        <div className="p-2 flex grow gap-2 flex-col  lg:flex-row">
          <div className="xl:col-span-2">
            <Overview />
          </div>
          <div className="p-2 flex grow gap-2 flex-col xl:flex-row ">
            <Sales />
            <Products />
            <ChannelRevenue />
          </div>
        </div>
        <Order />

        <footer className="flex flex-auto  items-center  h-16 px-4 sm:px-6 md:px-8">
          <div className="container mx-auto text-xs">
            <div className="flex items-center justify-between flex-auto w-full">
              <span>
                Copyright © 2025 <span className="font-semibold">Tabish</span>{" "}
                All rights reserved.
              </span>
              <div className="">
                <Link className="text-gray" href="/#">
                  Term &amp; Conditions
                </Link>
                <span className="mx-2 text-muted"> | </span>
                <Link className="text-gray" href="/#">
                  Privacy &amp; Policy
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
