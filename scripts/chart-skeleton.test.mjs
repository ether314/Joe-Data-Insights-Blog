// Checks on the placeholder shown while a chart loads. Run: node --test scripts/chart-skeleton.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import ts from "typescript";

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const require = createRequire(import.meta.url);
const SKELETON = "@/components/ChartSkeleton";
// The lane2 registry keeps its own placeholder.
const REGISTRIES = [
  "src/components/PostVisualization.tsx",
  "src/content/visualizations.tsx",
  "src/components/visualizations/stories/registry.tsx",
];

function render() {
  const { outputText } = ts.transpileModule(read("src/components/ChartSkeleton.tsx"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022 },
  });
  const loaded = { exports: {} };
  new Function("require", "module", "exports", outputText)(require, loaded, loaded.exports);
  const { createElement } = require("react");
  return require("react-dom/server").renderToStaticMarkup(createElement(loaded.exports.ChartSkeleton));
}

test("the skeleton reserves a chart's height on a themed surface", () => {
  const html = render();
  const rem = Number(html.match(/min-h-\[(\d+)rem\]/)?.[1]);
  assert.ok(rem >= 40, "shorter than the shortest dashboards (about 45rem with the figure's toolbar)");
  assert.match(html, /bg-\[var\(--surface-1\)\]/);
});

test("the skeleton keeps the text the smoke test reads as still loading", () => {
  assert.match(render(), /Loading interactive charts/);
  assert.match(read("scripts/smoke-test-viz-posts.mjs"), /forbidden: "Loading interactive charts"/);
});

test("the drawing is hidden from screen readers and only moves when motion is allowed", () => {
  const html = render();
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /motion-safe:animate-/);
  assert.doesNotMatch(html, /(?<!motion-safe:)animate-/);
});

for (const file of REGISTRIES) {
  test(`every lazy chart in ${file} loads behind the skeleton`, () => {
    const source = ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const names = [];
    for (const statement of source.statements) {
      if (!ts.isImportDeclaration(statement) || statement.moduleSpecifier.text !== SKELETON) continue;
      for (const element of statement.importClause.namedBindings.elements) names.push(element.name.text);
    }
    const bare = [];
    let calls = 0;
    const visit = (node) => {
      if (ts.isCallExpression(node) && node.expression.getText() === "dynamic") {
        calls += 1;
        const loading = node.arguments[1]?.properties?.find((p) => p.name?.getText() === "loading");
        const value = loading && (ts.isShorthandPropertyAssignment(loading) ? loading.name : loading.initializer);
        if (!value || !names.includes(value.getText())) {
          bare.push(source.getLineAndCharacterOfPosition(node.getStart()).line + 1);
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
    assert.ok(calls > 0, "found no dynamic() calls");
    assert.deepEqual(bare, [], `dynamic() without the skeleton at lines ${bare.slice(0, 10).join(", ")}`);
  });
}
