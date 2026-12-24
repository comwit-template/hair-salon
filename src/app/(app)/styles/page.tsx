import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Styles from "@/services/app/page/styles";

export const metadata = buildMetadata({ title: "스타일", description: "단발, 중단발, 긴 머리, 남성 스타일을 앞모습과 옆모습으로 보고 할 수 있는 디자이너와 시각을 확인하세요.", path: "/styles" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Styles />
    </Suspense>
  );
}
