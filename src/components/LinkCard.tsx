import type { LinkItem } from "@/lib/profile";

type LinkCardProps = {
  link: LinkItem;
  // null이면 아직 집계를 불러오지 못한 상태입니다.
  count: number | null;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex w-full items-center justify-center rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-center font-medium text-zinc-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
    >
      {link.title}
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal text-zinc-400 dark:text-zinc-500">
        {count === null ? "-" : `${count}회`}
      </span>
    </a>
  );
}
