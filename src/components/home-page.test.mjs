import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("home routes use one localized shared component", async () => {
  const [gl, es] = await Promise.all([
    read("pages/index.astro"),
    read("pages/es/index.astro"),
  ]);

  assert.match(gl, /HomePage locale="gl"/);
  assert.match(es, /HomePage locale="es"/);
});

test("home is the Residencia IA 2027 page", async () => {
  const home = await read("components/HomePage.astro");

  for (const price of ["540", "650", "770"]) assert.match(home, new RegExp(price));
  assert.match(home, /1–4 abril 2027/);
  assert.match(home, /1 al 4 de abril/);
  assert.match(home, /Do xoves 1 ao domingo 4 de abril/);
  assert.match(home, /Borja/);
  assert.match(home, /Iago/);
  assert.match(home, /Residencia IA 2027 en Anceu · 1–4 abril · Rural GPT/);
  assert.match(home, /entorno-anceu-og\.webp/);
  assert.match(home, /hideHeader/);
  for (const id of ["resultados", "residencia", "equipo", "talleres", "faq"]) {
    assert.match(home, new RegExp(`id="${id}"`));
  }
});

test("home drops the old campaign content and forbidden wording", async () => {
  const home = await read("components/HomePage.astro");

  assert.doesNotMatch(home, /Semana Santa/i);
  assert.doesNotMatch(home, /G-P-T/);
  assert.doesNotMatch(home, /IA para datos sensibles/);
  assert.doesNotMatch(home, /28 de noviembre|28 de novembro/);
  assert.doesNotMatch(home, /getWorkshopsOpenFirst/);
  assert.doesNotMatch(home, /room-102/);
});

test("only the early bird tier links to Stripe; reservation and Instagram fall back when empty", async () => {
  const home = await read("components/HomePage.astro");

  assert.match(
    home,
    /\{ price: 540, until: "2027-01-06", stripeUrl: "https:\/\/buy\.stripe\.com\/14AfZi8Km9BV3mLaV4eZ203" \}/,
  );
  assert.match(home, /\{ price: 650, until: "2027-02-15", stripeUrl: "" \}/);
  assert.match(home, /\{ price: 770, until: "2027-12-31", stripeUrl: "" \}/);
  assert.equal(home.match(/buy\.stripe\.com/g).length, 1);
  assert.match(home, /TIERS\[currentIndex\]\.stripeUrl \|\|/);
  assert.match(home, /const INSTAGRAM_URL = ""/);
  assert.match(
    home,
    /mailto:hola@ruralgpt\.gal\?subject=Reserva%20Residencia%20IA%202027/,
  );
  assert.match(home, /residencia-ia-galicia/);
});

test("home draws its own nav with language switch and opens the newsletter", async () => {
  const [home, popup] = await Promise.all([
    read("components/HomePage.astro"),
    read("components/NewsletterPopup.astro"),
  ]);

  assert.match(home, /getAlternateUrl/);
  assert.match(home, /openNewsletter/);
  assert.match(popup, /window as any\)\.openNewsletter/);
});

test("home uses responsive photos with the existing variants", async () => {
  const home = await read("components/HomePage.astro");

  for (const name of ["entorno-anceu", "sara-testimonial", "comida-incluida", "equipo"]) {
    assert.match(home, new RegExp(`${name}`));
  }
  assert.match(home, /srcset/);
  assert.match(home, /\[480, 800, 1200\]/);
});

test("home names the backers without the old cross wording", async () => {
  const home = await read("components/HomePage.astro");

  assert.doesNotMatch(home, /Anceu × Rural Hackers/);
  assert.match(home, /Anceu Coliving y Rural Hackers/);
  assert.match(home, /Anceu Coliving e Rural Hackers/);
  assert.match(home, /Rural GPT es un producto respaldado por Anceu Coliving y Rural Hackers\./);
  assert.match(home, /Rural GPT é un produto respaldado por Anceu Coliving e Rural Hackers\./);
  assert.doesNotMatch(home, /es una iniciativa de|é unha iniciativa de/);
});

test("the team is five people, with photos or untranslatable initials", async () => {
  const [home, team] = await Promise.all([
    read("components/HomePage.astro"),
    read("data/team.ts"),
  ]);

  for (const name of ["Nacho Márquez", "Agustín Jamardo", "África Rodríguez", "Ana Lagun", "Lucía Fernández Abuchdid"]) {
    assert.match(team, new RegExp(name));
  }
  for (const photo of ["nacho\\.png", "agus\\.png", "africa\\.jpg", "ana\\.webp", "lucia\\.webp"]) {
    assert.match(team, new RegExp(`/images/${photo}`));
  }
  assert.doesNotMatch(team, /initials: "AL"/);
  assert.doesNotMatch(team, /initials: "LF"/);
  assert.match(team, /Se encarga de la logística, las operaciones y la facilitación en Rural Hackers\./);
  assert.match(team, /Fundadora de A Rede: comunicación para proyectos culturales/);
  assert.match(team, /Fundadora de A Rede: comunicación para proxectos culturais/);
  assert.match(home, /getTeam\(locale\)/);
  assert.match(home, /translate="no"[^>]*>\s*<span>\{member\.initials\}/);
  assert.match(home, /class="logo bb" translate="no"/);
  assert.match(home, /class="bb foot-logo" translate="no"/);
  assert.doesNotMatch(home, />NM</);
});

test("pets are welcome: practical fact, FAQ and a responsive photo", async () => {
  const [home, faq] = await Promise.all([
    read("components/HomePage.astro"),
    read("data/residence-faq.ts"),
  ]);

  assert.match(home, /\["Mascotas", "Puedes venir con tu mascota"\]/);
  assert.match(home, /\["Mascotas", "Podes vir coa túa mascota"\]/);
  assert.match(faq, /Puedes venir con tu mascota a la residencia\./);
  assert.match(faq, /Podes vir coa túa mascota á residencia\./);
  assert.match(home, /getResidenceFaq\(locale\)/);
  assert.match(home, /\/images\/residencia\/mascotas-sofa-\$\{w\}\.webp/);
  assert.match(home, /petAlt: "Perro dormido en el sofá de Anceu Coliving"/);
  assert.match(home, /petAlt: "Can durmido no sofá de Anceu Coliving"/);
  for (const w of [480, 800, 1200]) {
    await readFile(new URL(`../public/images/residencia/mascotas-sofa-${w}.webp`, root));
  }
  await readFile(new URL("../public/images/ana.webp", root));
  await readFile(new URL("../public/images/lucia.webp", root));
});
