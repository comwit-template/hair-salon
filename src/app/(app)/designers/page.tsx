import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Designers from "@/services/app/page/designers";

export const metadata = buildMetadata({ title: "디자이너", description: "디자이너별 담당 스타일과 근무 시간입니다.", path: "/designers" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Designers />
    </Suspense>
  );
}
