import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { config } from "@/server/config";
import { salonApi } from "@/services/app/state/source";

const PAGES = ["/", "/styles", "/designers", "/services", "/reserve", "/location"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const base = config.SITE_URL;
  if (!base) return [];
  const { salon } = await salonApi.find();
  return [...PAGES, ...salon.styles.map(({ id }) => `/styles/${id}`)].map((path) => ({ url: new URL(path, base).href, changeFrequency: "weekly" }));
}
