import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pages = [
  "index.html",
  "exercise-01-html-basics/web-inventors.html",
  "exercise-02-css-layout/css-positioning.html",
  "exercise-02-css-layout/image-toggle.html",
  "exercise-02-css-layout/survey-form.html",
  "exercise-03-responsive-design/desktop-first.html",
  "exercise-03-responsive-design/mobile-first.html",
  "exercise-03-responsive-design/responsive-wireframe.html",
  "exercise-05-dom-manipulation/dom-performance.html",
  "exercise-05-dom-manipulation/speaker-timer.html",
  "exercise-05-dom-manipulation/topological-sort.html",
  "exercise-06-async-and-algorithms/bracket-checker.html"
];

test("all documented HTML demos exist", () => {
  pages.forEach((page) => assert.ok(existsSync(resolve(root, page)), page));
});

test("all local HTML references resolve", () => {
  const referencePattern = /(?:href|src)="([^"]+)"/g;

  for (const page of pages) {
    const filePath = resolve(root, page);
    const html = readFileSync(filePath, "utf8");

    for (const [, reference] of html.matchAll(referencePattern)) {
      if (/^(?:https?:|#|mailto:|tel:)/.test(reference)) continue;
      assert.ok(existsSync(resolve(dirname(filePath), reference)), `${page}: missing ${reference}`);
    }
  }
});
