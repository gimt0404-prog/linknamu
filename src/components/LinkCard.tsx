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
      className="block w-full rounded-2xl border border-foreground/10 bg-foreground/5 px-5 py-4 text-center font-medium transition hover:-translate-y-0.5 hover:bg-foreground/10 active:translate-y-0"
    >
      {title}
    </a>
  );
}
