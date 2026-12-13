export type LinkItem = {
  id: string;
  title: string;
  url: string;
  emoji?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로. 비워두면 이름 첫 글자로 표시 */
  avatar?: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값입니다. 나중에 실제 내용으로 교체하세요.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  avatar: "/avatar-placeholder.svg",
  links: [
    { id: "link-1", title: "링크 카드 1", url: "https://example.com" },
    { id: "link-2", title: "링크 카드 2", url: "https://example.com" },
    { id: "link-3", title: "링크 카드 3", url: "https://example.com" },
  ],
};
