import Link from "next/link";
import { Playground } from "@/components/Playground";
import { getProjects } from "@/content/projects";
export const metadata = {
  title: "Interaction playground",
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <main className="subpage" id="main-content">
      <div className="wrap">
        <div className="subnav">
          <Link href="/">MY WORLD · BACK TO SPAWN</Link>
          <span className="meta">
            Private design review · no real download controls
          </span>
        </div>
        <Playground projects={getProjects()} />
      </div>
    </main>
  );
}
