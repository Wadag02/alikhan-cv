import Link from "next/link";
import { ResumeDownload } from "./ResumeDownload";
export function Subnav({ source = "portfolio_projects" }: { source?: string }) {
  return (
    <div className="subnav">
      <Link href="/">MY WORLD · BACK TO SPAWN</Link>
      <ResumeDownload source={source} />
    </div>
  );
}
