import type { MetadataRoute } from "next";
import { perfil } from "@/content/perfil";
import { projetos } from "@/content/projetos";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: perfil.site, priority: 1 }, ...projetos.map(({ slug }) => ({ url: `${perfil.site}/projetos/${slug}`, priority: 0.8 }))];
}
