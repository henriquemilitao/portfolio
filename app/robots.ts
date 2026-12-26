import type { MetadataRoute } from "next";
import { perfil } from "@/content/perfil";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${perfil.site}/sitemap.xml` };
}
