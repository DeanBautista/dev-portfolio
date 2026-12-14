import { Link } from "react-router-dom";

export default function DetailNav() {
  return (
    <nav aria-label="Site" className="flex items-center justify-between py-6">
      <Link to="/" className="font-serif text-[26px]">
        Dean Bautista<span className="font-mono text-[15px] text-muted">_dev</span>
      </Link>
      <Link to={{ pathname: "/", hash: "#projects" }} className="border-b-2 border-ink pb-0.5 font-semibold">
        All projects
      </Link>
    </nav>
  );
}