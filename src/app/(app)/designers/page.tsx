import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Designers from "@/services/app/page/designers";

export const metadata = buildMetadata({ title: "디자이너", description: "디자이너마다 잘하는 스타일과 일하는 시간을 보고 예약하세요.", path: "/designers" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Designers />
    </Suspense>
  );
}
