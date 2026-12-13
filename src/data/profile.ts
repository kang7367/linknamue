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

export const profile: Profile = {
  name: "박강인",
  bio: "풀스택 개발자 | 무엇이든 뚝딱뚝딱 만듭니다",
  avatar: "/profile.png",
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/kang7367/dtw", emoji: "🐙" },
    { id: "blog", title: "블로그", url: "https://blog.naver.com/rkddls7367", emoji: "📝" },
    { id: "email", title: "이메일", url: "mailto:rkddls7367@naver.com", emoji: "✉️" },
  ],
};
