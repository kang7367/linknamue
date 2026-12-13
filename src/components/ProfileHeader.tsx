type Props = {
  name: string;
  bio: string;
  avatar?: string;
};

export default function ProfileHeader({ name, bio, avatar }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatar}
          alt={`${name} 프로필 사진`}
          className="h-36 w-36 rounded-full object-cover ring-4 ring-white shadow-md dark:ring-gray-800"
        />
      ) : (
        <div
          aria-label={`${name} 프로필 사진`}
          className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-green-600 text-4xl font-bold text-white ring-4 ring-white shadow-md dark:ring-gray-800"
        >
          {name.charAt(0)}
        </div>
      )}

      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{bio}</p>
    </section>
  );
}
