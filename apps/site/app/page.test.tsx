import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "./page";

const mail = "mailto:picklerdavid@gmail.com";
const resume = "/David_Pickler_Resume_Technical.pdf";

test("the bar has my name, Resume and a Connect that mails me", () => {
  render(<Home />);
  const bar = screen.getByRole("navigation", { name: "Site" });
  expect(within(bar).getByRole("link", { name: "David Pickler" })).toHaveAttribute("href", "#top");
  expect(within(bar).getByRole("link", { name: "Resume" })).toHaveAttribute("href", resume);
  expect(within(bar).getByRole("link", { name: "Connect" })).toHaveAttribute("href", mail);
});

test("no LinkedIn link while the profile URL is empty", () => {
  render(<Home />);
  expect(screen.queryByRole("link", { name: "LinkedIn" })).not.toBeInTheDocument();
});

test("the hero says who I am and what I'm open to", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Hi, I'm David.");
  expect(screen.getByText("I build apps and websites.")).toBeInTheDocument();
  expect(screen.getByText(/open to work as a Forward Deployed Engineer/)).toBeInTheDocument();
});

test("three tiles: Regiment jumps to its band, Divot and Dekk to the beta cards", () => {
  render(<Home />);
  const tiles = screen.getAllByTestId("app-tile");
  expect(tiles.map((t) => [t.textContent, t.getAttribute("href")])).toEqual([
    ["Regiment", "#regiment"],
    ["Divot", "#beta"],
    ["Dekk", "#beta"],
  ]);
  expect(document.getElementById("regiment")).not.toBeNull();
  expect(document.getElementById("beta")).not.toBeNull();
});

test("the Regiment band has its launch date and three described screenshots", () => {
  render(<Home />);
  const band = screen.getByRole("region", { name: "Regiment" });
  expect(within(band).getByText("Launching Dec 31")).toBeInTheDocument();
  expect(within(band).getByText("In beta on TestFlight now")).toBeInTheDocument();
  const shots = within(band).getAllByRole("img");
  expect(shots).toHaveLength(3);
  for (const shot of shots) expect(shot.getAttribute("alt")).toMatch(/^Regiment's .{40,}/);
});

test("Divot and Dekk sit under 'Also in beta on TestFlight'", () => {
  render(<Home />);
  const betaSection = screen.getByRole("region", { name: "Also in beta on TestFlight" });
  const names = within(betaSection)
    .getAllByRole("heading", { level: 3 })
    .map((h) => h.textContent);
  expect(names).toEqual(["Divot", "Dekk"]);
});

test("websites and the closing block are there; the last Connect mails me", () => {
  render(<Home />);
  expect(screen.getByRole("region", { name: "Websites" })).toBeInTheDocument();
  const work = screen.getByRole("region", { name: "Want to work together?" });
  expect(within(work).getByRole("link", { name: "Connect" })).toHaveAttribute("href", mail);
  expect(within(work).getByRole("link", { name: "Resume" })).toHaveAttribute("href", resume);
});

test("nothing on the page links to a project page or says coming soon", () => {
  const { container } = render(<Home />);
  for (const a of container.querySelectorAll("a"))
    expect(a.getAttribute("href")).not.toMatch(/^\/p\//);
  expect(container.textContent).not.toMatch(/coming soon|placeholder|to come/i);
});
