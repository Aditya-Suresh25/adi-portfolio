import Link from "next/link";

export default function NotFound() {
  return <main className="not-found"><p className="eyebrow">404 · Page not found</p><h1>This page isn’t here.</h1><Link className="button button-primary" href="/">Return home</Link></main>;
}
