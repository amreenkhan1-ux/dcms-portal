"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  FilePlus,
  UserCheck,
  FileText,
  ShieldAlert,
  Settings,
  HelpCircle,
  Shield,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  // Workspace Nav Links with Lucide SVGs
  const menuItems = [
    { name: "Overview", path: "/", icon: LayoutDashboard },
    { name: "Claim Tracking", path: "/tracking", icon: Search },
    { name: "+ Entry", path: "/entry", icon: FilePlus },
    { name: "Investigation", path: "/investigation", icon: UserCheck },
    { name: "Reports", path: "/reports", icon: FileText },
    { name: "FIB Claims", path: "/fib", icon: ShieldAlert },
  ];

  // System Nav Links with Lucide SVGs
  const systemItems = [
    { name: "Settings", path: "/settings", icon: Settings },
    { name: "Help Centre", path: "/help", icon: HelpCircle },
  ];

  return (
    <aside className="w-72 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 min-h-screen p-6 flex flex-col justify-between shrink-0 border-r border-slate-800/80 shadow-2xl transition-all duration-300">
      <div>
        {/* Modern Logo & Header Container */}
        <div className="flex items-center gap-4 pb-6 mb-8 border-b border-slate-800/60">
          <div className="relative w-14 h-14 bg-white p-2 rounded-2xl shadow-lg ring-2 ring-slate-700/50 flex items-center justify-center shrink-0 overflow-hidden group hover:scale-105 transition-all duration-300">
            <Image
              src="/logo.png"
              alt="State Life Logo"
              fill
              sizes="56px"
              className="object-contain p-1"
              priority
            />
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-base tracking-wider text-white uppercase leading-tight drop-shadow-sm">
                State Life
              </h2>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <p className="text-[11px] text-sky-400 font-semibold tracking-wide mt-0.5">
              Multan Zone • Operations
            </p>
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="space-y-8">
          {/* Workspace Category */}
          <div>
            <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase px-3 mb-3">
              Workspace
            </p>
            <nav className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-semibold transition-all duration-300 group ${
                      isActive
                        ? "bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-900/30 font-bold"
                        : "text-slate-300 hover:bg-slate-800/60 hover:text-white hover:translate-x-1.5 hover:shadow-sm"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 group-hover:text-sky-400"
                      }`}
                    />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* System Category */}
          <div>
            <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase px-3 mb-3">
              System
            </p>
            <nav className="space-y-2">
              {systemItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-semibold transition-all duration-300 group ${
                      isActive
                        ? "bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-900/30 font-bold"
                        : "text-slate-300 hover:bg-slate-800/60 hover:text-white hover:translate-x-1.5 hover:shadow-sm"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 transition-colors duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-slate-400 group-hover:text-sky-400"
                      }`}
                    />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Modern Footer Profile Section */}
      <div className="pt-5 border-t border-slate-800/80 flex items-center gap-3.5 px-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-emerald-500 ring-2 ring-slate-700/60 flex items-center justify-center font-extrabold text-xs text-white shadow-md shrink-0">
          A
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <p className="text-xs font-bold text-white leading-tight">
              State Life DCMS
            </p>
            <Shield className="w-3 h-3 text-emerald-400" />
          </div>
          <p className="text-[10px] text-slate-400 font-mono mt-0.5">
            v1.4.2 • Enterprise Secure
          </p>
        </div>
      </div>
    </aside>
  );
}