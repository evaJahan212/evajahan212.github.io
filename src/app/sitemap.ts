import { site, projects } from "@/data";
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", ...projects.map((p) => "/projects/" + p.slug + "/")].map(
    (path) => ({
      url: new URL(path, site).href,
    }),
  );
}
