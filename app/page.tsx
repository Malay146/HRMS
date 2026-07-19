"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, UserCheck, ArrowRight } from "lucide-react";
import Logo from "@/components/icons/logo";

export default function EntryPortal() {
  return (
    <div className="min-h-screen w-screen bg-zinc-50 flex flex-col justify-between p-6 select-none font-sans">
      {/* Header logo */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg border border-border bg-surface shadow-xs">
          <Logo className="w-4 h-4 text-zinc-950" />
        </div>
        <span className="text-h4 font-bold text-zinc-950 tracking-tight">
          HRMS Portal
        </span>
      </div>

      {/* Main content area */}
      <div className="max-w-3xl w-full mx-auto flex flex-col gap-6 text-center my-auto">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-black text-zinc-950 tracking-tight leading-none sm:text-4xl">
            Select Portal Entrance
          </h1>
          <p className="text-sm font-medium text-zinc-500 max-w-md mx-auto">
            Choose the interface role you would like to explore in this
            organization workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          {/* Admin entrance card */}
          <Link
            href="/admin"
            className="border border-zinc-200/80 hover:border-zinc-400 bg-surface rounded-2xl p-6 flex flex-col justify-between text-left transition-all hover:shadow-sm group cursor-pointer"
          >
            <div className="flex flex-col gap-4">
              <div className="size-11 rounded-xl bg-zinc-950 text-white flex items-center justify-center shadow-sm">
                <ShieldAlert className="size-5" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="text-lg font-bold text-zinc-950 group-hover:text-zinc-800 transition-colors">
                  HR Admin Portal
                </h2>
                <p className="text-xs text-zinc-400 font-semibold leading-relaxed">
                  Manage staff directories, department maps, weekly attendance
                  trends, leave approvals, and recruitment pipelines.
                </p>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-1.5 text-xs font-bold text-zinc-950">
              Enter Admin Panel
              <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Employee entrance card */}
          <Link
            href="/employee"
            className="border border-zinc-200/80 hover:border-zinc-400 bg-surface rounded-2xl p-6 flex flex-col justify-between text-left transition-all hover:shadow-sm group cursor-pointer"
          >
            <div className="flex flex-col gap-4">
              <div className="size-11 rounded-xl bg-zinc-100 text-zinc-800 border border-zinc-200 flex items-center justify-center shadow-xs">
                <UserCheck className="size-5" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="text-lg font-bold text-zinc-950 group-hover:text-zinc-800 transition-colors">
                  Employee Self-Service
                </h2>
                <p className="text-xs text-zinc-400 font-semibold leading-relaxed">
                  Clock in/out shifts, view personal calendars, track remaining
                  leave balances, complete tasks, and view announcements.
                </p>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-1.5 text-xs font-bold text-zinc-950">
              Enter Employee Dashboard
              <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="text-center text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
        HRMS Platform &bull; Grayscale Design System
      </div>
    </div>
  );
}
