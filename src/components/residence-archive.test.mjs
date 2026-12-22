import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const archive = () => read("components/ResidenceArchivePage.astro");

test("residence routes use one localized archive component", async () => {
  const [gl, es] = await Promise.all([
    read("pages/residencia-ia-galicia.astro"),
    read("pages/es/residencia-ia-galicia.astro"),
  ]);

  assert.match(gl, /ResidenceArchivePage locale="gl"/);
  assert.match(es, /ResidenceArchivePage locale="es"/);
});

test("archive lists the four past trainings, newest first", async () => {
  const page = await archive();

  assert.match(page, /Formaciones anteriores/);
  assert.match(page, /Formacións anteriores/);

  const es = page.slice(page.indexOf("const es"), page.indexOf("const gl"));
  const gl = page.slice(page.indexOf("const gl"), page.indexOf("const copy"));
  for (const [copy, dates] of [
    [es, ["28 de noviembre de 2026", "31 de octubre de 2026", "4–7 de junio de 2026", "23 de abril de 2026"]],
    [gl, ["28 de novembro de 2026", "31 de outubro de 2026", "4–7 de xuño de 2026", "23 de abril de 2026"]],
  ]) {
    const positions = dates.map((date) => copy.indexOf(date));
    assert.ok(positions.every((p) => p >= 0), `missing date in ${dates}`);
    assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  }

  assert.match(es, /Sesión práctica de IA aplicada para empresas y autónomos de AJE Ourense\./);
  assert.match(gl, /Sesión práctica de IA aplicada para empresas e autónomos de AJE Ourense\./);
  assert.match(es, /asesorías, gestorías y departamentos de administración/i);
  assert.match(gl, /asesorías, xestorías e departamentos de administración/i);
  assert.match(es, /12 profesionales · plazas agotadas/);
  assert.match(gl, /12 profesionais · prazas esgotadas/);
});

test("archive keeps the June residence facts, three days and Sara", async () => {
  const [page, testimonials] = await Promise.all([archive(), read("data/testimonials.ts")]);

  for (const day of ["Jueves", "Viernes", "Sábado", "Xoves", "Venres"]) {
    assert.match(page, new RegExp(day));
  }
  assert.match(page, /saraTestimonial/);
  assert.match(testimonials, /De media hora cada día a menos de un minuto\./);
  assert.match(testimonials, /De media hora cada día a menos dun minuto\./);
});

test("archive drops logistics, sales, prices and Stripe links", async () => {
  const page = await archive();

  assert.doesNotMatch(page, /accommodationFaq|Alojamiento y logística|Aloxamento e loxística/);
  // Some photos still live under /images/talleres-otono-2026/; page links must not.
  assert.doesNotMatch(page, /(?<!images)\/talleres/);
  assert.doesNotMatch(page, /€|price|buy\.stripe\.com|STRIPE/);
  assert.doesNotMatch(page, /editorial\.css|ui\/(SectionTag|EditorialSplit|CtaBand)/);
  assert.doesNotMatch(page, /Semana Santa/i);
});

test("archive shows four photos from one array, in order", async () => {
  const page = await archive();
  const photos = page.match(/const PHOTOS = \[([\s\S]*?)\];/)?.[1] ?? "";

  assert.deepEqual(
    [...photos.matchAll(/name: "([a-z0-9-]+)"/g)].map((m) => m[1]),
    ["que-pagas", "tareas-mierderas", "residencia-2026", "laboratorio-innovacion"],
  );
  // Participants' names on the notes are readable from 800 up.
  assert.match(photos, /name: "residencia-2026", dir: "residencia", widths: \[480\]/);
  for (const file of ["residencia-2026-480", "laboratorio-innovacion-1200"]) {
    await readFile(new URL(`../public/images/residencia/${file}.webp`, root));
  }
  for (const w of [800, 1200]) {
    await assert.rejects(readFile(new URL(`../public/images/residencia/residencia-2026-${w}.webp`, root)));
  }
});

test("archive closes on the 2027 residence and keeps its schema", async () => {
  const page = await archive();

  assert.match(page, /\/#residencia/);
  assert.match(page, /\/es\/#residencia/);
  assert.match(page, /"@type": "Event"/);
  assert.match(page, /EventCompleted/);
  assert.match(page, /BreadcrumbList/);
});
