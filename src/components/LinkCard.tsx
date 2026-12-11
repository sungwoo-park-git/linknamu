"use client";

import type { LinkItem } from "@/lib/profile";

function trackClick(id: string) {
  // sendBeacon은 페이지 이동 중에도 요청이 전송되도록 보장합니다.
  const payload = new Blob([JSON.stringify({ id })], { type: "application/json" });
  if (!navigator.sendBeacon("/api/click", payload)) {
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    }).catch(() => {});
  }
}

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick(link.id)}
      className="flex w-full items-center justify-center rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-center font-medium text-zinc-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
    >
      {link.title}
    </a>
  );
}
