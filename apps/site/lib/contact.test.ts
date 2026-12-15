import { expect, test } from "vitest";
import { connectHref, secondaryLinks } from "./contact";

test("resume always, linkedin only when set", () => {
  expect(secondaryLinks("")).toEqual([
    { key: "resume", label: "Resume", href: "/David_Pickler_Resume_Technical.pdf" },
  ]);
  expect(secondaryLinks("https://www.linkedin.com/in/x").map((l) => l.label)).toEqual([
    "Resume",
    "LinkedIn",
  ]);
});

test("connect mails the address", () => {
  expect(connectHref).toBe("mailto:picklerdavid@gmail.com");
});
