import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const hub = read("../public/mudanzas-en-mendoza.html");
const home = read("../index.html");
const app = read("../src/theme/MendozaHomeShell.tsx");
const destinations = read("../src/data/destinations.ts");
const seo = read("../src/components/SEO.tsx");
const robots = read("../public/robots.txt");
const redirects = read("../public/_redirects");
const vercel = JSON.parse(read("../../vercel.json"));
const sitemap = read("../public/sitemap-phase3.xml");

const hubTitle = hub.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
const hubDescription = hub.match(/<meta name="description" content="(.*?)">/)?.[1] ?? "";
const homeTitle = home.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
const homeDescription = home.match(/<meta name="description" content="(.*?)"\s*\/>/)?.[1] ?? "";

assert.ok(hubTitle.length > 0 && hubTitle.length <= 60, "Hub title must be present and concise");
assert.ok(hubDescription.length > 0 && hubDescription.length <= 160, "Hub meta description must be present and within snippet length");
assert.ok(homeTitle.length > 0 && homeTitle.length <= 60, "Home title must be present and concise");
assert.ok(homeDescription.length > 0 && homeDescription.length <= 160, "Home meta description must be present and within snippet length");
assert.match(hub, /rel="canonical" href="https:\/\/mudanzasmendoza\.com\.ar\/mudanzas-en-mendoza\.html"/);
assert.match(hub, /mudanzas-mendoza\/mudanzas-maipu\.html/);
assert.match(home, /rel="canonical" href="https:\/\/mudanzasmendoza\.com\.ar\/"/);
assert.match(app, /Guía, precios y servicios locales/);
assert.match(app, /mudanzas-mendoza-header-lg\.webp/);
assert.match(destinations, /Mudanzas en Maipú, Mendoza \| Guía local/);
assert.doesNotMatch(destinations, /title:[\s\S]{0,120}Mudanzas Miranda/);
assert.doesNotMatch(seo, /MovingCompany/);
assert.doesNotMatch(seo, /mudanzas miranda, fletes/);
assert.match(robots, /sitemap-phase3\.xml/);
assert.doesNotMatch(redirects, /^\/mudanzas-en-mendoza\.html\s/m);
assert.equal(vercel.cleanUrls, false);
assert.ok(!vercel.redirects.some((item) => item.source === "/mudanzas-en-mendoza.html"));
assert.match(sitemap, /<loc>https:\/\/mudanzasmendoza\.com\.ar\/mudanzas-en-mendoza\.html<\/loc>/);
assert.ok(existsSync(new URL("../public/img/mudanzas-mendoza-header-lg.webp", import.meta.url)), "Brand-aligned hero and social image must exist");

console.log("SEO smoke tests passed: homepage and hub metadata, local Maipú links, brand separation, schema, sitemap and route preservation.");
