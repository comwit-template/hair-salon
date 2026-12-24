/** 검색 결과와 공유 카드에 쓰는 기본값. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: "오번",
  /** 로고 글자. 관리자와 없는 화면에서 쓴다. 사이트의 이름은 살롱 정보를 따른다. */
  wordmark: "AUBURN",
  title: "오번 AUBURN | 헤어살롱 예약",
  description: "스타일 사진을 고르면 그 머리를 하는 디자이너와 걸리는 시간이 나와요. 그 시간이 통째로 비는 시각에 바로 예약을 신청하세요.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
