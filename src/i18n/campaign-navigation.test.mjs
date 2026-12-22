import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const exists = (path) => access(new URL(path, root)).then(() => true, () => false);

async function walk(dir) {
  const entries = await readdir(new URL(dir, root), { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(`${dir}${e.name}/`) : [`${dir}${e.name}`])),
  );
  return nested.flat();
}

test("inner header matches the home: text logo, pill menu, no reserve button", async () => {
  const [ui, header] = await Promise.all([read("i18n/ui.ts"), read("components/Header.astro")]);

  assert.match(header, /translate="no"[^>]*>\s*RURALGPT/);
  assert.match(header, /Bebas Neue/);
  assert.match(header, /border-radius:\s*999px/);
  assert.doesNotMatch(header, /header-cta|nav\.cta/);
  assert.doesNotMatch(ui, /nav\.cta/);
  assert.match(header, /min-height:\s*44px/);
  assert.match(header, /aria-expanded="false"/);
  assert.match(header, /aria-controls="header-nav"/);
  assert.match(header, /'Escape'/);
  assert.match(header, /:focus-visible/);
});

test("header and footer share the menu in order", async () => {
  const [ui, header, footer, nav] = await Promise.all([
    read("i18n/ui.ts"),
    read("components/Header.astro"),
    read("components/Footer.astro"),
    read("i18n/nav.ts"),
  ]);

  assert.match(header, /getNav\(/);
  assert.match(footer, /getNav\(/);
  assert.deepEqual(
    [...nav.matchAll(/t\('nav\.href\.(\w+)'\)/g)].map((m) => m[1]),
    ["residencia", "anteriores", "para_quen", "blog", "faq", "sobre_nos"],
  );
  assert.match(ui, /'nav\.href\.residencia': '\/#residencia'/);
  assert.match(ui, /'nav\.href\.residencia': '\/es\/#residencia'/);
  assert.match(ui, /'nav\.anteriores': 'Formacións anteriores'/);
  assert.match(ui, /'nav\.anteriores': 'Formaciones anteriores'/);
  assert.match(footer, /translate="no"/);
  assert.match(footer, /\.footer-nav a\s*\{[\s\S]*?min-width:\s*44px/);
});

test("autumn workshop pages, components and data are gone", async () => {
  for (const path of [
    "pages/talleres-otono-2026.astro",
    "pages/es/talleres-otono-2026.astro",
    "pages/talleres/[slug].astro",
    "pages/es/talleres/[slug].astro",
    "components/TalleresOtonoPage.astro",
    "components/WorkshopLandingPage.astro",
    "components/ui/PriceCard.astro",
    "components/ui/CtaBand.astro",
    "components/ui/EditorialSplit.astro",
    "data/talleres-otono-2026.ts",
  ]) {
    assert.equal(await exists(path), false, path);
  }
  const routes = await read("i18n/routes.ts");
  assert.doesNotMatch(routes, /talleres/);
});

test("workshop URLs redirect to past trainings with a single 301", async () => {
  const [config, netlify] = await Promise.all([
    read("../astro.config.mjs"),
    read("../netlify.toml"),
  ]);
  const redirects = Object.fromEntries(
    [...config.matchAll(/'([^']+)':\s*\{\s*status:\s*(\d+),\s*destination:\s*'([^']+)'/g)]
      .map(([, from, status, to]) => [from, { status: Number(status), to }]),
  );

  const gl = ["talleres-otono-2026", "talleres", "talleres/ia-produtividade", "talleres/ia-asesorias-xestorias", "talleres/web-producto-digital"];
  const es = ["talleres-otono-2026", "talleres", "talleres/ia-productividad", "talleres/ia-asesorias-gestorias", "talleres/web-producto-digital"];
  for (const path of gl) {
    assert.deepEqual(redirects[`/${path}/`], { status: 301, to: "/residencia-ia-galicia/" }, path);
  }
  for (const path of es) {
    assert.deepEqual(redirects[`/es/${path}/`], { status: 301, to: "/es/residencia-ia-galicia/" }, path);
  }
  for (const { to } of Object.values(redirects)) {
    assert.doesNotMatch(to, /(?<!confirmacion-)talleres/);
    assert.equal(redirects[to], undefined, `redirect chain through ${to}`);
  }

  // Any other slug: Netlify splat, before the /es/* 404 rule.
  for (const [from, to] of [
    ["/talleres/*", "/residencia-ia-galicia/"],
    ["/es/talleres/*", "/es/residencia-ia-galicia/"],
  ]) {
    assert.ok(netlify.includes(`from = "${from}"\n  to = "${to}"\n  status = 301`), from);
  }
  assert.ok(netlify.indexOf('from = "/es/talleres/*"') < netlify.indexOf('from = "/es/*"'));
});

test("no page links to a removed workshop or offers a past one", async () => {
  const files = (await walk("")).filter((f) => /\.(astro|md|ts)$/.test(f));

  for (const file of files) {
    const content = await read(file);
    assert.doesNotMatch(content, /(href=|\]\()["']?(\/es)?\/talleres/, file);
    if (/legal\.astro$|ResidenceArchivePage\.astro$/.test(file)) continue;
    assert.doesNotMatch(content, /28 de noviembre|28 de novembro|31 de octubre|31 de outubro|28 NOV|31 out\b/i, file);
    assert.doesNotMatch(content, /199 € \+ IV/, file);
    assert.doesNotMatch(content, /talleres de otoño|talleres de outono/i, file);
  }
});

test("FAQ routes share the residence FAQ, pets included", async () => {
  const [gl, es, page] = await Promise.all([
    read("pages/faq.astro"),
    read("pages/es/faq.astro"),
    read("components/FaqPage.astro"),
  ]);

  assert.match(gl, /FaqPage locale="gl"/);
  assert.match(es, /FaqPage locale="es"/);
  assert.match(page, /getResidenceFaq\(locale\)/);
  assert.match(page, /FAQPage/);
  assert.match(page, /#residencia/);
});

test("sitemap has no workshop routes", async () => {
  const [config, robots] = await Promise.all([
    read("../astro.config.mjs"),
    read("../public/robots.txt"),
  ]);
  const sitemap = config.slice(config.indexOf("integrations"));

  assert.doesNotMatch(sitemap, /(?<!confirmacion-)talleres/);
  assert.match(sitemap, /residencia-ia-galicia/);
  assert.match(robots, /sitemap-index\.xml/);
});

test("audience and team pages send visitors to the 2027 residence", async () => {
  for (const [path, href] of [
    ["pages/para-quen.astro", 'href="/#residencia"'],
    ["pages/es/para-quien.astro", 'href="/es/#residencia"'],
    ["pages/sobre-nos.astro", 'href="/#residencia"'],
    ["pages/es/sobre-nosotros.astro", 'href="/es/#residencia"'],
  ]) {
    const page = await read(path);
    assert.ok(page.includes(href), path);
    assert.doesNotMatch(page, /Lista de espera/);
  }
});

test("about pages introduce the five team members", async () => {
  for (const path of ["pages/sobre-nos.astro", "pages/es/sobre-nosotros.astro"]) {
    const page = await read(path);
    for (const name of ["Agustín Jamardo", "África Rodríguez", "Nacho Márquez"]) {
      assert.match(page, new RegExp(name), path);
    }
    // Ana and Lucía come from the shared team data.
    assert.match(page, /getTeam\("(gl|es)"\)/, path);
    assert.match(page, /translate="no"/, path);
  }
});

test("blog CTAs point to the 2027 residence", async () => {
  const ui = await read("i18n/ui.ts");
  assert.match(ui, /blog\.cta_link_href':\s*'\/#residencia'/);
  assert.match(ui, /blog\.cta_link_href':\s*'\/es\/#residencia'/);

  for (const [locale, index, href] of [
    ["gl", "pages/blog/index.astro", "/#residencia"],
    ["es", "pages/es/blog/index.astro", "/es/#residencia"],
  ]) {
    assert.ok((await read(index)).includes(`href="${href}"`), index);

    for (const file of await readdir(new URL(`content/blog/${locale}/`, root))) {
      const content = await read(`content/blog/${locale}/${file}`);
      assert.ok(content.includes(`](${href})`), file);
      assert.doesNotMatch(content, /reserva (tu plaza|a túa praza)/i, file);
    }
  }
});
