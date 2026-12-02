import Link from "next/link";
export default function NotFound() {
  return (
    <main className="subpage" id="main-content">
      <div className="wrap">
        <span className="eyebrow">UNEXPLORED TERRITORY · 404</span>
        <h1>This path ends here.</h1>
        <p>The project or page you’re looking for is not available.</p>
        <Link className="button primary" href="/">
          Back to Spawn
        </Link>
      </div>
    </main>
  );
}
