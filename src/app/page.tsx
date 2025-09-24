import { ChartBarBigIcon } from "lucide-react";
import Navbar from "./components/Navbar";
import Sidebar, { SidebarItem } from "./components/ui/Sidebar";
import Overview from "./components/Overview";
import Sales from "./components/Sales";
import Products from "./components/Products";

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <main className="bg-gray-100 overflow-hidden flex  min-w-0">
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
          </div>
        </div>
      </main>
    </>
  );
}
