"use client";

import {
  BellDotIcon,
  MailOpen,
  MenuIcon,
  SearchIcon,
  SettingsIcon,
  UserCircle,
  UserIcon,
} from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import Dropdown, { DropdownItem } from "./ui/Dropdown";

export default function Navbar() {
  return (
    <nav className="z-1000  w-screen backdrop-blur-lg sticky top-0  flex px-2 py-2 justify-between  border-b-1 shadow-xs shadow-gray-500">
      <div className="flex gap-2">
        <MenuIcon />
        <SearchIcon />
      </div>
      <div className="flex gap-3">
        {/* Languages menu */}
        <Dropdown
          trigger={
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/us.svg"
              width="25"
              height="25"
              alt="USA"
            />
          }
        >
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/us.svg"
              width="25"
              height="25"
              alt="USA"
            />
            <span>USA</span>
          </DropdownItem>
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/br.svg"
              width="25"
              height="25"
              alt="Brazil"
            />
            <span>Brazilian</span>
          </DropdownItem>
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/cn.svg"
              width="25"
              height="25"
              alt="China"
            />
            <span>Mandarin</span>
          </DropdownItem>
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/in.svg"
              width="25"
              height="25"
              alt="India"
            />
            <span>Hindi</span>
          </DropdownItem>
          <DropdownItem>
            <Image
              src="https://hatscripts.github.io/circle-flags/flags/ru.svg"
              width="25"
              height="25"
              alt="Russia"
            />
            <span>Russian</span>
          </DropdownItem>
        </Dropdown>
        {/* Notifications menu */}
        <Dropdown trigger={<BellDotIcon />}>
          <div className="flex justify-between p-2">
            <h3>Notifications</h3>
            <MailOpen />
          </div>
          <div>
            <DropdownItem>
              <UserIcon />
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
        <SettingsIcon />
        <UserCircle />
        <Image
          className="rounded-2xl"
          loading="lazy"
          src="/img/thumb-1.jpg"
          width={"20"}
          height={"20"}
          alt="Profile Icon"
        />
      </div>
    </nav>
  );
}
