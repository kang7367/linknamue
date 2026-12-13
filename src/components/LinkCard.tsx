import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
};

export default function LinkCard({ link }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
    >
      {link.emoji && <span className="text-xl" aria-hidden>{link.emoji}</span>}
      <span className="flex-1 text-center">{link.title}</span>
      {/* 이모지 폭만큼 오른쪽 여백을 맞춰 제목을 가운데 정렬 */}
      {link.emoji && <span className="w-5" aria-hidden />}
    </a>
  );
}
