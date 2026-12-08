"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  // 페이지 이동을 막지 않도록 sendBeacon으로 클릭을 기록한다
  const recordClick = () => {
    const endpoint = `/api/clicks/${encodeURIComponent(id)}`;
    if (!navigator.sendBeacon?.(endpoint)) {
      fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      className="block w-full rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-4 text-center font-semibold text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_8px_24px_-8px_rgba(0,0,0,0.6)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.12] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
    >
      {title}
    </a>
  );
}
