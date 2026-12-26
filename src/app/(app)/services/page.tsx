import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Services from "@/services/app/page/services";

export const metadata = buildMetadata({ title: "시술과 가격", description: "머리 길이별 가격과 시술별 소요 시간, 여러 시술을 함께 받을 때의 총비용을 확인할 수 있습니다.", path: "/services" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Services />
    </Suspense>
  );
}
