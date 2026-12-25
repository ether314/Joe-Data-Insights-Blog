import Link from "@/components/Link";
import { StoryMapControls } from "@/components/StoryMapControls";
import { CATEGORY_THEMES } from "@/lib/category-themes";
import { buildStoryMap } from "@/lib/story-map.mjs";
import { categorySlug, type PostCardData } from "@/types/post";

/**
 * Server-rendered SVG: without JavaScript every dot is still a link with a native
 * tooltip. StoryMapControls adds the readout, touch taps and arrow keys.
 */
export function HeroStoryMap({ stories }: { stories: PostCardData[] }) {
  const { clusters, dotRadius } = buildStoryMap(stories);
  const newest = stories[0]?.slug;

  return (
    <StoryMapControls>
      <ul className="grid grid-cols-4 gap-x-2 gap-y-6 lg:grid-cols-7">
        {clusters.map(({ category, radius, points }, index) => {
          const slug = categorySlug(category);
          return (
            <li
              key={category}
              className="flex min-w-0 flex-col items-center"
              style={{ color: CATEGORY_THEMES[category].accent }}
            >
              <svg viewBox="-50 -50 100 100" className="aspect-square w-full overflow-visible">
                <radialGradient id={`story-halo-${slug}`}>
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
                <circle
                  r={Math.min(radius * 1.35, 50)}
                  fill={`url(#story-halo-${slug})`}
                  aria-hidden
                />
                <g className="story-drift" style={{ animationDelay: `${-index * 1.7}s` }}>
                  {points.map(({ story, x, y, opacity }) => (
                    <a
                      key={story.slug}
                      href={`/blog/${story.slug}`}
                      className="story-dot"
                      data-story={story.title}
                      data-desk={category}
                    >
                      <title>{story.title}</title>
                      {story.slug === newest && (
                        <circle
                          className="story-pulse"
                          cx={x}
                          cy={y}
                          r={dotRadius * 1.9}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1"
                          aria-hidden
                        />
                      )}
                      <circle cx={x} cy={y} r={dotRadius} fill="currentColor" fillOpacity={opacity} />
                    </a>
                  ))}
                </g>
              </svg>
              <Link
                href={`/category/${slug}`}
                className="mt-1 text-center text-[11px] font-semibold leading-tight text-slate-300 hover:text-white hover:underline sm:text-xs"
              >
                {category}
                <span className="block font-normal text-slate-400">
                  {points.length} {points.length === 1 ? "story" : "stories"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </StoryMapControls>
  );
}
