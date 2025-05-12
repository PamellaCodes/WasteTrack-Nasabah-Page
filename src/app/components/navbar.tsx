"use client";

import React from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  if (pathname === "/tambahDataSampah") return null;
  if (pathname === "/penarikanTunai") return null;
  if (pathname === "/notaSetoran") return null;
  if (pathname === "/pengaturan") return null;
  if (pathname === "/tambahDataDistribusi") return null;

  const tabs = [
    { name: "Nasabah", href: "/dashboard" },
    { name: "Jemput", href: "/jemput" },
    { name: "Penarikan", href: "/penarikan" },
    { name: "Sortir", href: "/sortir" },
    { name: "Histori", href: "/histori" },
    { name: "Distribusi", href: "/distribusi" },
    { name: "Kontribusi", href: "/kontribusi" },
  ];

  return (
    <section id="Dashboard">
      <header className="mb-0">
        <div className="bg-lime-400 text-black w-[100%] overflow-hidden font-sans">
          <div className="px-4 py-8 flex justify-between items-center">
            {/* Header */}
            <Link href="/pengaturan">
              <div className="flex items-center space-x-6">
                <img
                  className="w-14 h-14 rounded-full object-cover border-2 border-gray-400"
                  src="/"
                  alt="Profile pict"
                />
                <div>
                  <div className="font-bold text-sm">Bank Sampah Mojus 08</div>
                  <div className="text-xs text-gray-700">
                    Jl. Moh yunus No. 53
                  </div>
                </div>
                {/* notification */}
                <a
                  href="/"
                  className="w-14 h-14 bg-white/30 backdrop-blur-md border border-gray-100 rounded-full flex items-center justify-center ml-8"
                >
                  <Bell />
                </a>
              </div>
            </Link>
          </div>

          {/* Navigation Tab */}
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex space-x-3 px-4 text-sm font-medium whitespace-nowrap">
              {tabs.map((tab) => (
                <Link
                  key={tab.name}
                  href={tab.href}
                  className={`text-sm font-semibold px-3 py-2 rounded-full 
          hover-black-600 focus:outline-black-500 focus:bg-black focus:text-white ${
            pathname === tab.href ? "bg-black text-white" : "text-gray-700"
          }`}
                >
                  {tab.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </header>
    </section>
  );
};

export default Navbar;
