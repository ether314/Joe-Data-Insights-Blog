import Link from "@/components/Link";
import type { Post } from "@/types/post";
import { categorySlug } from "@/types/post";

/** Stands in for an article that was pulled, so old links explain what happened. */
export function WithdrawnNotice({
  post,
  withdrawn,
}: {
  post: Post;
  withdrawn: NonNullable<Post["withdrawn"]>;
}) {
  const date = new Date(`${withdrawn.date}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <article className="site-content site-container py-12" data-withdrawn={post.slug}>
      <h1 className="text-2xl font-bold text-slate-900">{post.title}</h1>
      <div className="mt-6 max-w-2xl rounded-xl border-l-4 border-amber-500 bg-amber-50 p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-800">
          Withdrawn {date}
        </p>
        <p className="mt-3 leading-relaxed text-slate-700">{withdrawn.reason}</p>
      </div>
      <p className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-cyan-600">
        <Link href={`/category/${categorySlug(post.category)}`}>More in {post.category}</Link>
        <Link href="/methodology">How we work</Link>
        <Link href="/contact">Contact us</Link>
      </p>
    </article>
  );
}
