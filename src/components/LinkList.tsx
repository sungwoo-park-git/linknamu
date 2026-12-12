"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/lib/profile";

type Props = {
  links: LinkItem[];
};

export default function LinkList({ links }: Props) {
  // 데이터를 받기 전이거나 조회에 실패하면 null이며, 카드에는 "-"로 표시됩니다.
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/click")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<{ counts: Record<string, number> }>;
      })
      .then((data) => {
        if (!cancelled) setCounts(data.counts);
      })
      .catch((error) => console.error("클릭 수를 불러오지 못했습니다:", error));

    return () => {
      cancelled = true;
    };
  }, []);

  const handleClick = (id: string) => {
    // keepalive: 새 탭으로 이동해도 요청이 취소되지 않도록 합니다.
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        // 저장에 성공한 경우에만 화면의 클릭 수를 1 늘립니다. 조회 전이면 "-"를 유지합니다.
        setCounts((prev) => (prev ? { ...prev, [id]: (prev[id] ?? 0) + 1 } : prev));
      })
      .catch((error) => console.error("클릭 기록에 실패했습니다:", error));
  };

  return (
    <nav className="flex w-full flex-col gap-4">
      {links.map((link) => (
        <LinkCard
          key={link.id}
          link={link}
          count={counts ? (counts[link.id] ?? 0) : null}
          onClick={() => handleClick(link.id)}
        />
      ))}
    </nav>
  );
}
