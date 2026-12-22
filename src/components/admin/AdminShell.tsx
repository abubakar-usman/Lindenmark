"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Inbox,
  FileText,
  Briefcase,
  Users,
  LogOut,
  ExternalLink,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/inquiries", label: "Inquiries & RFPs", icon: Inbox },
  { href: "/admin/insights", label: "Insights CMS", icon: FileText },
  { href: "/admin/case-studies", label: "Case Studies", icon: Briefcase },
  { href: "/admin/subscribers", label: "Subscribers", icon: Users },
];

export function AdminShell({
  userEmail,
  userName,
  children,
}: {
  userEmail: string;
  userName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F8F7F4]">
      <aside className="lg:w-64 bg-[#0D1B2A] text-[#F8F7F4] flex flex-col justify-between p-5 border-r border-[#A9844F]/25 shrink-0">
        <div className="space-y-6">
          <div className="space-y-2 pb-4 border-b border-white/10">
            <Image
              src="/brand/logo-light.svg"
              alt="Lindenmark Admin"
              width={190}
              height={32}
              className="h-7 w-auto"
            />
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#A9844F] font-semibold">
              Partner Desk Console
            </p>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#1B4D4E] text-white"
                      : "text-[#EFECE6]/75 hover:bg-[#16263A] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 text-[#A9844F]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 space-y-3 text-xs">
          <div>
            <p className="font-semibold text-white">{userName}</p>
            <p className="text-[#EFECE6]/60 truncate">{userEmail}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[#A9844F] hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" /> View Public Site
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="inline-flex items-center gap-1.5 text-left text-red-300 hover:text-red-200"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 p-6 sm:p-8 lg:p-10 overflow-x-hidden">{children}</div>
    </div>
  );
}
