"use client";

import {
  BriefcaseIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  CurrencyDollarIcon,
  LinkIcon,
  MapPinIcon,
  PencilIcon,
} from "@heroicons/react/20/solid";
import { Menu } from "@headlessui/react";

export default function Headings() {
  return (
    <div className="lg:flex lg:items-center lg:justify-between">
      <div className="min-w-0 flex-1">
        <h2 className="text-2xl font-bold  sm:truncate sm:text-3xl sm:tracking-tight">
          Back End Developer
        </h2>
        <div className="mt-1 flex flex-col sm:mt-0 sm:flex-row sm:flex-wrap sm:space-x-6">
          <div className="mt-2 flex items-center text-sm ">
            <BriefcaseIcon className="mr-1.5 h-5 w-5 " aria-hidden="true" />
            Full-time
          </div>
          <div className="mt-2 flex items-center text-sm ">
            <MapPinIcon className="mr-1.5 h-5 w-5 " aria-hidden="true" />
            Remote
          </div>
          <div className="mt-2 flex items-center text-sm ">
            <CurrencyDollarIcon
              className="mr-1.5 h-5 w-5 "
              aria-hidden="true"
            />
            $120k – $140k
          </div>
          <div className="mt-2 flex items-center text-sm ">
            <CalendarIcon className="mr-1.5 h-5 w-5 " aria-hidden="true" />
            Closing on January 9, 2020
          </div>
        </div>
      </div>
      <div className="mt-5 flex lg:mt-0 lg:ml-4">
        <button className="hidden sm:inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50">
          <PencilIcon
            className="mr-1.5 h-5 w-5 text-gray-400"
            aria-hidden="true"
          />
          Edit
        </button>
        <button className="ml-3 hidden sm:inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50">
          <LinkIcon
            className="mr-1.5 h-5 w-5 text-gray-400"
            aria-hidden="true"
          />
          View
        </button>
        <button className="sm:ml-3 inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">
          <CheckIcon className="mr-1.5 h-5 w-5" aria-hidden="true" />
          Publish
        </button>
        <Menu as="div" className="relative ml-3 sm:hidden">
          <Menu.Button className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 hover:ring-gray-400">
            More
            <ChevronDownIcon
              className="ml-1.5 h-5 w-5 text-gray-400"
              aria-hidden="true"
            />
          </Menu.Button>
          <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
            <Menu.Item>
              {({ active }) => (
                <a
                  href="#"
                  className={`${
                    active ? "bg-gray-100" : ""
                  } block px-4 py-2 text-sm text-gray-700`}
                >
                  Edit
                </a>
              )}
            </Menu.Item>
            <Menu.Item>
              {({ active }) => (
                <a
                  href="#"
                  className={`${
                    active ? "bg-gray-100" : ""
                  } block px-4 py-2 text-sm text-gray-700`}
                >
                  View
                </a>
              )}
            </Menu.Item>
          </Menu.Items>
        </Menu>
      </div>
    </div>
  );
}
