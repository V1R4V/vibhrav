import type { MetadataRoute } from "next"
import { projects } from "@/lib/portfolio-data"
import { productFilms } from "@/lib/project-films"

const site = "https://vibhrav.com"

// /cinematic is noindex and /about redirects to /#about, so neither is listed.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site, changeFrequency: "monthly", priority: 1 },
    ...projects.map(project => ({ url: `${site}/projects/${project.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...productFilms.map(film => ({ url: `${site}/films/${film.slug}`, changeFrequency: "yearly" as const, priority: 0.5 })),
  ]
}
