import { Link, useLocation, useNavigate } from "react-router-dom";

export default function BackButton({ hash = "#projects" }) {
  const navigate = useNavigate();
  const { key } = useLocation();
  const cameFromSite = key !== "default";

  const onClick = (e) => {
    if (!cameFromSite) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(-1); // real "back", so the home page restores its old scroll position
  };

  return (
    <Link
      to={{ pathname: "/", hash }}
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-xl border-2 border-ink px-4 py-2 font-semibold transition duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:bg-card hover:shadow-[4px_4px_0_var(--color-lav)]"
    >
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
        Back
    </Link>
  );
}