import React from "react";
export default function Products() {
  return (
    <div className="grow bg-white rounded-xl shadow-xl p-2">
      <div className="flex w-full justify-between mb-2">
        <span className="font-semibold">Top Product</span>
        <button className="bg-gray-200 rounded-md p-1 ">View All</button>
      </div>
      <ul>
        <li>
          <div className="flex flex-row grow justify-between">
            <div className="flex gap-1">
              <img src="/img/product-7.jpg" alt="" width={50} />
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Neko poster</span>
                <span className="font-light text-sm">Sold: 1249</span>
              </div>
            </div>
            <span className="float-right p-1 rounded-md bg-green-400/25 w-fit h-fit text-green-600">
              +15%
            </span>
          </div>
        </li>
        <li>
          <div className="flex flex-row grow justify-between">
            <div className="flex gap-1">
              <img src="/img/product-3.jpg" alt="" width={50} />
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Echoes Necklace</span>
                <span className="font-light text-sm">Sold: 1145</span>
              </div>
            </div>
            <span className="float-right p-1 rounded-md bg-green-400/25 w-fit h-fit text-green-600">
              +10%
            </span>
          </div>
        </li>
        <li>
          <div className="flex flex-row grow justify-between">
            <div className="flex gap-1">
              <img src="/img/product-9.jpg" alt="" width={50} />
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Spiky ring</span>
                <span className="font-light text-sm">Sold: 1073</span>
              </div>
            </div>
            <span className="float-right p-1 rounded-md bg-green-400/25 w-fit h-fit text-green-600">
              +8%
            </span>
          </div>
        </li>
        <li>
          <div className="flex flex-row grow justify-between">
            <div className="flex gap-1">
              <img src="/img/product-10.jpg" alt="" width={50} />
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Poster</span>
                <span className="font-light text-sm">Sold: 1073</span>
              </div>
            </div>
            <span className="float-right p-1 rounded-md bg-green-400/25 w-fit h-fit text-green-600">
              +2%
            </span>
          </div>
        </li>
        <li>
          <div className="flex flex-row grow justify-between">
            <div className="flex gap-1 ">
              <img src="/img/product-12.jpg" alt="" width={50} />
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Il Limone</span>
                <span className="font-light text-sm">Sold: 1145</span>
              </div>
            </div>
            <span className="float-right p-1 rounded-md bg-red-400/25 w-fit h-fit text-red-600">
              -6%
            </span>
          </div>
        </li>
        <li>
          <div className="flex flex-row grow justify-between">
            <div className="flex gap-1 ">
              <img src="/img/product-6.jpg" alt="" width={50} />
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Ringed Earring</span>
                <span className="font-light text-sm">Sold: 1201</span>
              </div>
            </div>
            <span className="float-right p-1 rounded-md bg-red-400/25 w-fit h-fit text-red-600">
              -16%
            </span>
          </div>
        </li>
      </ul>
    </div>
  );
}
