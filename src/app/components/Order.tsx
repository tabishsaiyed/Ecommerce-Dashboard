import React from "react";

export default function Order() {
  return (
    <div className="bg-white rounded-xl shadow-2xl mx-6"  >
      <div className="flex w-full justify-between mb-2 p-4">
        <span className="font-semibold">Orders summary</span>
        <button className="bg-gray-200 rounded-md p-1 ">View Orders</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full p-2 text-sm ">
          <thead className="text-center text-gray-500 border-b-2">
            <tr>
              <th colSpan={1}>Order</th>
              <th colSpan={1}>Status</th>
              <th colSpan={1}>Date</th>
              <th colSpan={1}>Customer</th>
              <th colSpan={1}>Amount spent</th>
            </tr>
          </thead>
          <tbody className="p-3 text-sm ">
            <tr className="border-b-1 text-center  hover:bg-gray-200 ">
              <td className="p-3">
                <span className="cursor-pointer select-none font-semibold hover:text-primary">
                  #92627
                </span>
              </td>
              <td className="p-3">
                <div className="flex items-center">
                  <span className="badge-dot w-3 h-3 border border-white dark:border-gray-900 rounded-full text-xs font-semibold text-white bg-emerald-500"></span>
                  <span className="ml-2 rtl:mr-2 capitalize font-semibold text-emerald-500">
                    Paid
                  </span>
                </div>
              </td>
              <td className="p-3">
                <span>09/07/2022</span>
              </td>
              <td className="p-3">Tara Fletcher</td>
              <td className="p-3">
                <span className="heading-text font-bold">$279.00</span>
              </td>
            </tr>
            <tr className="border-b-1 text-center hover:bg-gray-200  ">
              <td className="p-3">
                <span className="cursor-pointer select-none font-semibold hover:text-primary">
                  #92509
                </span>
              </td>
              <td className="p-3">
                <div className="flex items-center">
                  <span className="badge-dot w-3 h-3 border border-white dark:border-gray-900 rounded-full text-xs font-semibold text-white bg-amber-500"></span>
                  <span className="ml-2 rtl:mr-2 capitalize font-semibold text-amber-500">
                    Pending
                  </span>
                </div>
              </td>
              <td className="p-3">
                <span>26/06/2022</span>
              </td>
              <td className="p-3">Joyce Freeman</td>
              <td className="p-3">
                <span className="heading-text font-bold">$831.00</span>
              </td>
            </tr>
            <tr className="border-b-1 text-center  hover:bg-gray-200">
              <td className="p-3">
                <span className="cursor-pointer select-none font-semibold hover:text-primary">
                  #91631
                </span>
              </td>
              <td className="p-3">
                <div className="flex items-center">
                  <span className="badge-dot w-3 h-3 border border-white dark:border-gray-900 rounded-full text-xs font-semibold text-white bg-emerald-500"></span>
                  <span className="ml-2 rtl:mr-2 capitalize font-semibold text-emerald-500">
                    Paid
                  </span>
                </div>
              </td>
              <td className="p-3">
                <span>18/06/2022</span>
              </td>
              <td className="p-3">Brittany Hale</td>
              <td className="p-3">
                <span className="heading-text font-bold">$142.00</span>
              </td>
            </tr>
            <tr className="border-b-1 text-center hover:bg-gray-200">
              <td className="p-3">
                <span className="cursor-pointer select-none font-semibold hover:text-primary">
                  #90963
                </span>
              </td>
              <td className="p-3">
                <div className="flex items-center">
                  <span className="badge-dot w-3 h-3 border border-white dark:border-gray-900 rounded-full text-xs font-semibold text-white bg-emerald-500"></span>
                  <span className="ml-2 rtl:mr-2 capitalize font-semibold text-emerald-500">
                    Paid
                  </span>
                </div>
              </td>
              <td className="p-3">
                <span>11/06/2022</span>
              </td>
              <td className="p-3">Luke Cook</td>
              <td className="p-3">
                <span className="heading-text font-bold">$232.00</span>
              </td>
            </tr>
            <tr className="border-b-1 text-center hover:bg-gray-200">
              <td className="p-3">
                <span className="cursor-pointer select-none font-semibold hover:text-primary">
                  #89332
                </span>
              </td>
              <td className="p-3">
                <div className="flex items-center">
                  <span className="badge-dot w-3 h-3 border border-white dark:border-gray-900 rounded-full text-xs font-semibold text-white bg-amber-500"></span>
                  <span className="ml-2 rtl:mr-2 capitalize font-semibold text-amber-500">
                    Pending
                  </span>
                </div>
              </td>
              <td className="p-3">
                <span>02/06/2022</span>
              </td>
              <td className="p-3">Eileen Horton</td>
              <td className="p-3">
                <span className="heading-text font-bold">$597.00</span>
              </td>
            </tr>
            <tr className="border-b-1 text-center hover:bg-gray-200">
              <td className="p-3">
                <span className="cursor-pointer select-none font-semibold hover:text-primary">
                  #89107
                </span>
              </td>
              <td className="p-3">
                <div className="flex items-center">
                  <span className="badge-dot w-3 h-3 border border-white dark:border-gray-900 rounded-full text-xs font-semibold text-white bg-red-500"></span>
                  <span className="ml-2 rtl:mr-2 capitalize font-semibold text-red-500">
                    Failed
                  </span>
                </div>
              </td>
              <td className="p-3">
                <span>16/04/2022</span>
              </td>
              <td className="p-3">Frederick Adams</td>
              <td className="p-3">
                <span className="heading-text font-bold">$72.00</span>
              </td>
            </tr>
            <tr className="border-b-1 text-center hover:bg-gray-200">
              <td className="p-3">
                <span className="cursor-pointer select-none font-semibold hover:text-primary">
                  #89021
                </span>
              </td>
              <td className="p-3">
                <div className="flex items-center">
                  <span className="badge-dot w-3 h-3 border border-white dark:border-gray-900 rounded-full text-xs font-semibold text-white bg-emerald-500"></span>
                  <span className="ml-2 rtl:mr-2 capitalize font-semibold text-emerald-500">
                    Paid
                  </span>
                </div>
              </td>
              <td className="p-3">
                <span>13/04/2022</span>
              </td>
              <td className="p-3">Lee Wheeler</td>
              <td className="p-3">
                <span className="heading-text font-bold">$110.00</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
