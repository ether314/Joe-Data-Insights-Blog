"""Replace one article's title, excerpt, content and hero in src/data/posts.ts.

Usage: python3 scripts/lane3/set-article.py spec.json
spec: {"slug", "title", "excerpt", "content", "imageUrl", "imageAlt", "date", "keyPoints"}
keyPoints is required when the entry already has some, so old claims cannot survive a rewrite.
Line endings of the existing entry are preserved.
"""
import json, pathlib, re, sys

spec = json.load(open(sys.argv[1]))
path = pathlib.Path("src/data/posts.ts")
text = path.read_bytes().decode("utf-8")
start = text.index(f'slug: "{spec["slug"]}"')
end = text.index("\n  },", start)
entry = text[start:end]
newline = "\r\n" if "\r\n" in entry else "\n"

for name in ("title", "excerpt", "imageUrl", "imageAlt"):
    if name not in spec:
        continue
    pattern = re.compile(rf'(\n\s*{name}:\s*)"(?:[^"\\]|\\.)*"')
    assert pattern.search(entry), name
    entry = pattern.sub(lambda m: m.group(1) + json.dumps(spec[name], ensure_ascii=False), entry, count=1)

content = spec["content"]
assert "`" not in content and "${" not in content
template = "`" + content.replace("\n", newline) + "`"
found = re.search(r'(\n\s*content:\s*)(?:`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*")', entry)
assert found, "content"
entry = entry[:found.start()] + found.group(1) + template + entry[found.end():]
points = re.compile(r'(\n(\s*)keyPoints:\s*)\[(?:\s*"(?:[^"\\]|\\.)*",?)*\s*\]')
if points.search(entry):
    assert spec.get("keyPoints"), "this entry has keyPoints; put new ones in the spec"
    def block(m):
        inner = m.group(2)
        lines = [inner + "  " + json.dumps(k, ensure_ascii=False) + "," for k in spec["keyPoints"]]
        return m.group(1) + newline.join(["[", *lines, inner + "]"])
    entry = points.sub(block, entry, count=1)
if "updatedAt" not in entry:
    entry = re.sub(r'(publishedAt: "[^"]+",)', lambda m: m.group(1) + newline + f'    updatedAt: "{spec["date"]}",', entry)
path.write_bytes((text[:start] + entry + text[end:]).encode("utf-8"))
print("updated", spec["slug"])
