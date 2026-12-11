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
      className="flex w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-6 py-4 text-center font-medium text-stone-800 shadow-[0_10px_30px_-14px_rgba(170,95,45,0.35)] backdrop-blur-md transition duration-300 hover:bg-white/65 hover:shadow-[0_14px_34px_-14px_rgba(170,95,45,0.4)] active:scale-[0.99]"
    >
      {link.title}
    </a>
  );
}
