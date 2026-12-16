import { projects, profile } from "@/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Art } from "@/components/Art";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function get({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return { title: p.title, description: p.summary };
}
export default async function Case(props: Props) {
  const p = await get(props),
    i = projects.indexOf(p);
  return (
    <article className="study">
      <Link href="/#projects">
        <ArrowLeft /> All projects
      </Link>
      <div className="grid12">
        <div>
          <small>
            Case study 0{i + 1} / {p.category}
          </small>
          <h1>{p.title}</h1>
          <p className="lead">{p.summary}</p>
          <p>{p.tools}</p>
          {p.repo && (
            <a className="btn" href={profile.github + "/" + p.repo}>
              Repository <ArrowUpRight />
            </a>
          )}
        </div>
        <figure>
          <Art index={i + 1} />
          <figcaption>Concept illustration</figcaption>
        </figure>
      </div>
      {p.details.map(([title, body]) => (
        <section className="split" key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <div className="between">
        {[-1, 1].map((step) => {
          const other =
            projects[(i + step + projects.length) % projects.length];
          return (
            <Link key={step} href={"/projects/" + other.slug}>
              <small>{step < 0 ? "← Previous" : "Next →"}</small>
              {other.title}
            </Link>
          );
        })}
      </div>
    </article>
  );
}
