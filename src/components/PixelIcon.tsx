export function PixelIcon({
  name = "gem",
  className = "",
}: {
  name?: string;
  className?: string;
}) {
  const paths: Record<string, string> = {
    gem: "M8 2h8v2h4v4h2v6h-2v4h-4v4H8v-4H4v-4H2V8h2V4h4z",
    eye: "M6 4h12v2h4v4h2v4h-2v4h-4v2H6v-2H2v-4H0v-4h2V6h4z",
    pickaxe: "M4 2h12v2h4v4h2v6h-4V8h-4l-2 2v4h-2v4H8v4H4v-4h2v-4h2v-4h2V6H4z",
    sword:
      "M18 0h6v6h-2v4h-4v4h-4v4h2v4h-4v-2h-2v2H8v2H2v-6h2v-2h2v-2H4v-4h4v2h4V8h4V4h2z",
    book: "M2 2h8v2h4V2h8v18h-8v2h-4v-2H2z",
    cloud: "M6 8V4h10v4h4v4h4v8H0v-8h4V8z",
    code: "M6 4h4v4H6v4H2v2h4v4h4v4H6v-4H2v-4H0v-4h2V8h4zm12 0h-4v4h4v4h4v2h-4v4h-4v4h4v-4h4v-4h2v-4h-2V8h-4z",
    compass: "M8 0h8v4h4v4h4v8h-4v4h-4v4H8v-4H4v-4H0V8h4V4h4z",
    trophy:
      "M6 2h12v2h6v8h-4v4h-6v4h4v4H6v-4h4v-4H4v-4H0V4h6zm-2 4v4h2V6zm14 0v4h2V6z",
  };
  return (
    <svg
      className={`pixel-icon ${className}`}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path d={paths[name] || paths.gem} />
      {name === "eye" && (
        <>
          <path d="M6 8h12v8H6z" fill="#8cdf95" />
          <path d="M10 6h4v12h-4z" fill="#102e2d" />
        </>
      )}
      {name === "gem" && (
        <path d="M8 6h8v4H8v6H4V8h4z" fill="#ffffff" opacity=".45" />
      )}
      {name === "compass" && <path d="m16 6-4 8-4 4 2-8z" fill="#162a27" />}
    </svg>
  );
}
