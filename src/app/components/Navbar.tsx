"use client";

import {
  MailOpen,
  UserIcon,
} from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import Dropdown, { DropdownItem } from "./ui/Dropdown";

export default function Navbar() {
  const [showSearhcModal, setShowSearchModal] = useState(false);
  return (
    <nav className="z-1000   backdrop-blur-lg sticky top-0  flex px-2 py-2 justify-between  border-b-1 shadow-xs shadow-gray-500">
      <div className="flex gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1em"
          height="1em"
          viewBox="0 0 24 24"
          className="hover:bg-gray-200  rounded-2xl"
        >
          <path
            fill="currentColor"
            d="M4 18q-.425 0-.712-.288T3 17t.288-.712T4 16h16q.425 0 .713.288T21 17t-.288.713T20 18zm0-5q-.425 0-.712-.288T3 12t.288-.712T4 11h16q.425 0 .713.288T21 12t-.288.713T20 13zm0-5q-.425 0-.712-.288T3 7t.288-.712T4 6h16q.425 0 .713.288T21 7t-.288.713T20 8z"
          />
        </svg>


        <div className="hover:bg-gray-200  px-1 rounded-lg" onClick={
          ()=>{
            setShowSearchModal(prev=>!prev)
          }
        }>
          {/* Search icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24"
            
          >
            <g fill="none">
              <path
                fill="currentColor"
                d="M19 11a8 8 0 1 1-16 0a8 8 0 0 1 16 0"
                opacity=".16"
              />
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m21 21l-4.343-4.343m0 0A8 8 0 1 0 5.343 5.343a8 8 0 0 0 11.314 11.314"
              />
            </g>
          </svg>
        </div>
      </div>
      <div className="flex gap-3">
        {/* Languages menu */}
        <Dropdown
          trigger={
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/us.svg"
              width="16"
              height="16"
              alt="USA"
            />
          }
        >
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/us.svg"
              width="16"
              height="16"
              alt="USA"
            />
            <span>USA</span>
          </DropdownItem>
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/br.svg"
              width="16"
              height="16"
              alt="Brazil"
            />
            <span>Brazilian</span>
          </DropdownItem>
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/cn.svg"
              width="16"
              height="16"
              alt="China"
            />
            <span>Mandarin</span>
          </DropdownItem>
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/in.svg"
              width="16"
              height="16"
              alt="India"
            />
            <span>Hindi</span>
          </DropdownItem>
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/ru.svg"
              width="16"
              height="16"
              alt="Russia"
            />
            <span>Russian</span>
          </DropdownItem>
        </Dropdown>
        {/* Notifications menu */}
        <Dropdown
          trigger={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              className="hover:bg-gray-200  rounded-2xl"
            >
              <path
                fill="currentColor"
                d="M12 22q-.825 0-1.412-.587T10 20h4q0 .825-.587 1.413T12 22m-8-3v-2h2v-7q0-2.075 1.25-3.687T10.5 4.2v-.7q0-.625.438-1.062T12 2t1.063.438T13.5 3.5v.325q-.25.5-.375 1.05T13 6q0 2.075 1.463 3.538T18 11v6h2v2zM18 9q-1.25 0-2.125-.875T15 6t.875-2.125T18 3t2.125.875T21 6t-.875 2.125T18 9"
              />
            </svg>
          }
        >
          <div className="flex justify-between p-2">
            <h3>Notifications</h3>
            <MailOpen />
          </div>
          <div>
            <DropdownItem>
              <UserIcon width="16" height="16" />
              <span className="truncate ">
                Jeremiah Minsk mentioned your in comment.
              </span>
              <span>2 minutes ago</span>
            </DropdownItem>
          </div>
          <div className="w-full">
            <DropdownItem>
              <UserIcon />
              <span className="truncate ">
                Failian Alexander invited you to new project
              </span>
              <span>2 minutes ago</span>
            </DropdownItem>
          </div>
        </Dropdown>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1em"
          height="1em"
          viewBox="0 0 24 24"
          className="hover:bg-gray-200  rounded-2xl"
        >
          <path
            fill="currentColor"
            d="M10.825 22q-.675 0-1.162-.45t-.588-1.1L8.85 18.8q-.325-.125-.612-.3t-.563-.375l-1.55.65q-.625.275-1.25.05t-.975-.8l-1.175-2.05q-.35-.575-.2-1.225t.675-1.075l1.325-1Q4.5 12.5 4.5 12.337v-.675q0-.162.025-.337l-1.325-1Q2.675 9.9 2.525 9.25t.2-1.225L3.9 5.975q.35-.575.975-.8t1.25.05l1.55.65q.275-.2.575-.375t.6-.3l.225-1.65q.1-.65.588-1.1T10.825 2h2.35q.675 0 1.163.45t.587 1.1l.225 1.65q.325.125.613.3t.562.375l1.55-.65q.625-.275 1.25-.05t.975.8l1.175 2.05q.35.575.2 1.225t-.675 1.075l-1.325 1q.025.175.025.338v.674q0 .163-.05.338l1.325 1q.525.425.675 1.075t-.2 1.225l-1.2 2.05q-.35.575-.975.8t-1.25-.05l-1.5-.65q-.275.2-.575.375t-.6.3l-.225 1.65q-.1.65-.587 1.1t-1.163.45zM11 20h1.975l.35-2.65q.775-.2 1.438-.587t1.212-.938l2.475 1.025l.975-1.7l-2.15-1.625q.125-.35.175-.737T17.5 12t-.05-.787t-.175-.738l2.15-1.625l-.975-1.7l-2.475 1.05q-.55-.575-1.212-.962t-1.438-.588L13 4h-1.975l-.35 2.65q-.775.2-1.437.588t-1.213.937L5.55 7.15l-.975 1.7l2.15 1.6q-.125.375-.175.75t-.05.8q0 .4.05.775t.175.75l-2.15 1.625l.975 1.7l2.475-1.05q.55.575 1.213.963t1.437.587zm1.05-4.5q1.45 0 2.475-1.025T15.55 12t-1.025-2.475T12.05 8.5q-1.475 0-2.487 1.025T8.55 12t1.013 2.475T12.05 15.5M12 12"
          />
        </svg>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1em"
          height="1em"
          viewBox="0 0 24 24"
          className="hover:bg-gray-200  rounded-2xl"
        >
          <path
            fill="currentColor"
            d="M9.775 12q-.9 0-1.5-.675T7.8 9.75l.325-2.45q.2-1.425 1.3-2.363T12 4t2.575.938t1.3 2.362l.325 2.45q.125.9-.475 1.575t-1.5.675zM4 18v-.8q0-.85.438-1.562T5.6 14.55q1.55-.775 3.15-1.162T12 13t3.25.388t3.15 1.162q.725.375 1.163 1.088T20 17.2v.8q0 .825-.587 1.413T18 20H6q-.825 0-1.412-.587T4 18"
          />
        </svg>
      </div>
    </nav>
  );
}
