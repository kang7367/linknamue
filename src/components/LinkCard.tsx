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
      className="group flex w-full items-center gap-3 rounded-[1.25rem] border border-white/60 bg-white/45 px-5 py-[1.125rem] text-[0.975rem] font-semibold text-stone-800 shadow-[0_4px_24px_-8px_rgba(120,70,40,0.18)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_8px_28px_-8px_rgba(120,70,40,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70 active:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_4px_24px_-8px_rgba(0,0,0,0.5)] dark:hover:bg-white/[0.1]"
    >
      {link.emoji && (
        <span className="w-6 text-center text-xl" aria-hidden>
          {link.emoji}
        </span>
      )}
      <span className="flex-1 text-center">{link.title}</span>
      {/* 이모지 폭만큼 오른쪽 여백을 맞춰 제목을 가운데 정렬 */}
      {link.emoji && <span className="w-6" aria-hidden />}
    </a>
  );
}
