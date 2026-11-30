import { redirect } from "next/navigation";

// The About page was folded into the homepage on 2026-11-29: the intro
// block now closes the homepage and "What I help with" sits above Latest
// writing. /about redirects there so old links keep working.
export default function AboutPage() {
  redirect("/#contact");
}
