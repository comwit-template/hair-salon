/** 검색 결과와 공유 카드에 쓰는 기본값. 화면마다 다른 값은 buildMetadata({ ... }) 로 바꾼다. */
export const siteConfig = {
  name: "오번",
  /** 로고 글자. 관리자와 없는 화면에서 쓴다. 사이트의 이름은 살롱 정보를 따른다. */
  wordmark: "AUBURN",
  title: "오번 AUBURN | 헤어살롱 예약",
  description: "스타일별 시술 가격과 소요 시간을 비교하고 담당 디자이너와 예약 가능한 시간을 확인할 수 있습니다.",
  /** 1200×630, public/og.png */
  ogImage: "/og.png",
  locale: "ko_KR",
  lang: "ko",
  /** X(트위터) 계정. @ 를 포함해 적는다. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
