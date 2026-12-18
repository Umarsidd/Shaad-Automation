"use client";

import { useState } from "react";
import { ErpSidebar } from "./ErpSidebar";
import { ErpTopHeader } from "./ErpTopHeader";

interface ErpShellProps {
  title: string;
  children: React.ReactNode;
}

export function ErpShell({ title, children }: ErpShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F8F3EA]">
      <ErpSidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <ErpTopHeader
          title={title}
          onToggleSidebar={() => setCollapsed((prev) => !prev)}
          onOpenMobile={() => setMobileOpen(true)}
        />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
