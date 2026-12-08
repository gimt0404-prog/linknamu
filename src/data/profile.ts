export type LinkItem = {
  /** 클릭 수 집계에 쓰이는 고유 ID (영문/숫자/하이픈) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "김태균",
  bio: "포켓몬 트레이너",
  image: "/profile.svg",
  links: [
    { id: "instagram", title: "Instagram", url: "https://instagram.com" },
    { id: "youtube", title: "YouTube", url: "https://youtube.com" },
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "blog", title: "블로그", url: "https://example.com" },
  ],
};
