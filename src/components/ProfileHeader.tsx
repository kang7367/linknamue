type Props = {
  name: string;
  bio: string;
  avatar?: string;
};

// 정사각형 사진 + 겹친 그림자와 안쪽 하이라이트로 살짝 떠 있는 느낌
const frame =
  "h-32 w-32 rounded-[1.75rem] ring-1 ring-white/70 shadow-[0_1px_2px_rgba(120,70,40,0.08),0_12px_32px_-8px_rgba(120,70,40,0.35)] dark:ring-white/10 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.7)]";

export default function ProfileHeader({ name, bio, avatar }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatar} alt={`${name} 프로필 사진`} className={`${frame} object-cover`} />
      ) : (
        <div
          aria-label={`${name} 프로필 사진`}
          className={`${frame} flex items-center justify-center bg-gradient-to-br from-orange-300 to-rose-400 text-4xl font-semibold text-white`}
        >
          {name.charAt(0)}
        </div>
      )}

      <h1 className="mt-7 text-[1.625rem] font-bold tracking-tight text-stone-900 dark:text-white">
        {name}
      </h1>
      <p className="mt-2 text-[0.95rem] text-stone-500 dark:text-stone-400">{bio}</p>
    </section>
  );
}
