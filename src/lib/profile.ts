export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

// 프로필 정보 (여기만 수정하면 페이지에 반영됩니다).
export const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  // 프로필 사진 URL (비워 두면 이름 첫 글자를 표시)
  photoUrl: "/profile.jpeg",
};

// 링크 목록. id는 클릭 수 집계 키이므로 한 번 정하면 바꾸지 마세요. 현재는 더미 값입니다.
export const links: LinkItem[] = [
  { id: "github", title: "🐙 깃허브", url: "https://github.com/sungwoo-park-git" },
  { id: "linkedin", title: "👨‍💼 LinkedIn", url: "https://www.linkedin.com/in/성우-박-431856190" },
  { id: "blog", title: "✍️ 블로그", url: "https://blog.naver.com/wellwish" },
  { id: "facebook", title: "🛜 Facebook", url: "https://facebook.com/swpark.kb" },
];
