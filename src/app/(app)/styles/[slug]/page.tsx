import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { LENGTHS, servicesLabel, spanLabel, styleWork } from "@/lib/salon";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import StyleDetail from "@/services/app/page/style";
import { salonApi } from "@/services/app/state/source";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { salon } = await salonApi.find();
  const style = salon.styles.find(({ id }) => id === slug);
  if (!style) return { title: "스타일", robots: { index: false, follow: false } };
  const work = styleWork(salon, style);
  return buildMetadata({
    title: style.name,
    description: `${style.line} ${LENGTHS[work.length]}, ${servicesLabel(work.services)}, ${spanLabel(work.minutes)}.`,
    path: `/styles/${slug}`,
  });
}

// 본문은 정적이다. 화면이 주소의 slug 를 직접 읽는다(src/app/.ai.md → Data routes).
export default function Page() {
  return (
    <>
      <Suspense fallback={<PageBones />}>
        <StyleDetail />
      </Suspense>
      <Suspense>
        <Connection />
      </Suspense>
    </>
  );
}

async function Connection() {
  await connection();
  return null;
}
