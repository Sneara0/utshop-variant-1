"use client";

import Link from "next/link";
import { Bell, CheckCircle2, RefreshCw } from "lucide-react";
import { useStore } from "@/components/store/StoreProvider";

export default function NotificationsPage() {
  const { notifications } = useStore();

  return (
    <main className="flex-1 bg-[#f7f8fa]">
      <section className="mx-auto max-w-[920px] px-6 py-10 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#17253d]">
              Notifications
            </h1>
            <p className="mt-1 text-sm text-[#64748b]">
              {notifications.length}{" "}
              {notifications.length === 1 ? "notification" : "notifications"}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ecfdf3] px-3 py-1.5 text-xs font-semibold text-[#15803d]">
            <CheckCircle2 aria-hidden="true" className="size-4" />
            All caught up
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[#e5e9ef] bg-white px-5 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#fff4e5] text-[#f59e0b]">
              <Bell aria-hidden="true" className="size-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#17253d]">
                Your Notifications
              </p>
              <p className="mt-0.5 text-xs text-[#64748b]">
                All notifications are read
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-lg border border-[#e5e9ef] px-3 py-2 text-xs font-semibold text-[#17253d] transition-colors hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
          >
            <RefreshCw aria-hidden="true" className="size-3.5" />
            Refresh
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-[#e5e9ef] bg-white shadow-sm">
          {notifications.length > 0 ? (
            <div className="divide-y divide-[#edf0f4]">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-start gap-4 px-5 py-5 transition-colors hover:bg-[#f8fafc] sm:px-6"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#ecfdf3] text-[#16a34a] ring-4 ring-[#f0fdf4]">
                    <Bell aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#17253d] transition-colors group-hover:text-[#ff5a1f]">
                      {item.message}
                    </p>
                    <p className="mt-1 text-sm text-[#64748b]">
                      Updated just now
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-16 text-center sm:py-20">
              <Bell
                aria-hidden="true"
                className="mx-auto size-20 rounded-full bg-[#f1f5f9] p-5 text-[#94a3b8]"
                strokeWidth={1.5}
              />
              <p className="mt-5 text-base font-semibold text-[#17253d]">
                No notifications yet
              </p>
              <p className="mx-auto mt-2 max-w-[340px] text-sm leading-6 text-[#64748b]">
                Sign in to receive personalized notifications about your
                orders and account.
              </p>
              <Link
                href="/login"
                className="mt-5 inline-flex rounded-lg bg-[#ff5a1f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#e64a1b]"
              >
                Sign In
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
