export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

// 프로필 정보 (여기만 수정하면 페이지에 반영됩니다). 현재는 더미 값입니다.
export const profile = {
  name: "박성우",
  bio: "세계 최강 바이브코더",
  // 프로필 사진 URL (비워 두면 이름 첫 글자를 표시)
  photoUrl: "/dummy-profile.svg",
};

// 링크 목록. id는 클릭 수 집계 키이므로 한 번 정하면 바꾸지 마세요. 현재는 더미 값입니다.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/example" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/in/example" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];
