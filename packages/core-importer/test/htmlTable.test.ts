import { test } from "node:test";
import assert from "node:assert/strict";
import { htmlToMarkdown } from "../src/converters/htmlToMarkdown.ts";

test("a web table with line breaks inside cells stays one row per <tr>", () => {
  const html = `<table><thead><tr><th>Type</th><th>Focus</th></tr></thead><tbody><tr><td><p>Strategic</p>
<i>(long)</i></td><td>What<br>and why</td></tr></tbody></table>`;
  assert.equal(htmlToMarkdown(html).markdown, "| Type | Focus |\n| --- | --- |\n| Strategic (long) | What and why |");
});
