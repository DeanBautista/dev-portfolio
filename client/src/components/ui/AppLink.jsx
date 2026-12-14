import { Link } from "react-router-dom";

// project detail routes use the router; everything else stays a normal <a>
export default function AppLink({ href, children, ...rest }) {
  if (href?.startsWith("/projects/")) {
    return <Link to={href} {...rest}>{children}</Link>;
  }
  return <a href={href} {...rest}>{children}</a>;
}