/**
 * The interactive is a self-contained page in public/interactive/humanoid-robot-platforms/
 * (its own scripts, styles and data), shown here in a frame so its styles stay its own.
 */
const SRC = "/interactive/humanoid-robot-platforms/index.html";

export function HumanoidRobotPlatformsEmbed() {
  return (
    <div className="w-full" data-viz="humanoid-robot-platforms-compared-2026">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-600">
          Humanoid robot platforms compared: head-to-head specs, photos and demo videos, funding, a maker map and
          a payback calculator.
        </p>
        <a
          href={SRC}
          target="_blank"
          rel="noopener"
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
        >
          Open full screen ↗
        </a>
      </div>
      <iframe
        src={SRC}
        title="Interactive comparison of humanoid robot platforms"
        className="h-[85vh] min-h-[560px] w-full rounded-xl border border-slate-200 bg-white"
      />
    </div>
  );
}
