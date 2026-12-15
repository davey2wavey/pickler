import { expect, test } from "vitest";
import { projects } from "@/data/projects";
import { isShowcased, showcaseApps } from "./showcase";

test("the home page shows Regiment, Divot and Dekk, in that order", () => {
  expect(showcaseApps(projects).map((p) => p.slug)).toEqual(["regiment", "divot", "dekk"]);
});

test("a missing showcase app fails loudly", () => {
  expect(() => showcaseApps(projects.filter((p) => p.slug !== "divot"))).toThrow(/divot/);
});

test("only the showcase slugs count as showcased", () => {
  expect(isShowcased("regiment")).toBe(true);
  expect(isShowcased("runway")).toBe(false);
});
