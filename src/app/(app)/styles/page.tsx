import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Styles from "@/services/app/page/styles";

export const metadata = buildMetadata({ title: "스타일", description: "머리 길이별로 스타일의 앞모습과 옆모습을 비교하고 가격과 예약 가능한 시간을 확인할 수 있습니다.", path: "/styles" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Styles />
    </Suspense>
  );
}
