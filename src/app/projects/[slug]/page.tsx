import { ProjectDetail } from "@/components/ProjectDetail";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/content/projects";
export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = getProject((await params).slug);
  return {
    title: p?.title || "Project not found",
    description: p?.description,
    alternates: { canonical: `/projects/${p?.slug || ""}` },
  };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return <ProjectDetail project={p}/>;
}
