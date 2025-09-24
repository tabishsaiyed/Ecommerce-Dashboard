import Image from "next/image";
import React from "react";

export default function CountryMap() {
  return (
    <div className="bg-whit flex flex-col gap-6 rounded-xl border shadow-xl py-4 px-4">
      <div className="flex flex-col">
        <h1 className="font-bold text-lg">Top Countries</h1>
        <div className="flex flex-col xl:flex-row  gap-4 mt-4">
          <div className="flex flex-row gap-2">
            <div className="flex">
              <Image
                src="https://hatscripts.github.io/circle-flags/flags/us.svg"
                width="16"
                height="16"
                alt="USA"
              />
            </div>
            <div className="flex flex-1 grow justify-between">
              <div className="flex-1 flex-row">
                United States
                <div className="flex flex-row">
                  <div className="h-1.5 w-[38%] border-r-0 rounded-l-full bg-sky-600 dark:opacity-70"></div>
                  <div className="h-1.5 w-[90%] border-l-0 rounded-r-full bg-gray-100 dark:opacity-70"></div>
                </div>
              </div>
              <div className="grid place-content-end text-xs ">38.61%</div>
            </div>
          </div>
          <div className="flex flex-row gap-2">
            <div className="flex">
              <Image
                src="https://hatscripts.github.io/circle-flags/flags/br.svg"
                width="16"
                height="16"
                alt="Brazil"
              />
            </div>
            <div className="flex flex-1 grow justify-between">
              <div className="flex-1 flex-row">
                Brazil
                <div className="flex flex-row">
                  <div className="h-1.5 w-[28%] border-r-0 rounded-l-full bg-sky-600 dark:opacity-70"></div>
                  <div className="h-1.5 w-[90%] border-l-0 rounded-r-full bg-gray-100 dark:opacity-70"></div>
                </div>
              </div>
              <div className="grid place-content-end text-xs ">28.61%</div>
            </div>
          </div>
           <div className="flex flex-row gap-2">
            <div className="flex">
              <Image
                src="https://hatscripts.github.io/circle-flags/flags/in.svg"
                width="16"
                height="16"
                alt="India"
              />
            </div>
            <div className="flex flex-1 grow justify-between">
              <div className="flex-1 flex-row">
                India
                <div className="flex flex-row">
                  <div className="h-1.5 w-[26%] border-r-0 rounded-l-full bg-sky-600 dark:opacity-70"></div>
                  <div className="h-1.5 w-[100%] border-l-0 rounded-r-full bg-gray-100 dark:opacity-70"></div>
                </div>
              </div>
              <div className="grid place-content-end text-xs ">26.61%</div>
            </div>
          </div>
           <div className="flex flex-row gap-2">
            <div className="flex">
              <Image
                src="https://hatscripts.github.io/circle-flags/flags/cn.svg"
                width="16"
                height="16"
                alt="China"
              />
            </div>
            <div className="flex flex-1 grow justify-between">
              <div className="flex-1 flex-row">
                China
                <div className="flex flex-row">
                  <div className="h-1.5 w-[12%] border-r-0 rounded-l-full bg-sky-600 dark:opacity-70"></div>
                  <div className="h-1.5 w-[100%] border-l-0 rounded-r-full bg-gray-100 dark:opacity-70"></div>
                </div>
              </div>
              <div className="grid place-content-end text-xs ">12.61%</div>
            </div>
          </div>  
        </div>
      </div>
    </div>
  );
}
