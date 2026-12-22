# Cambios de Lucía del 22/12: formaciones anteriores, cabecera y equipo

Origen: doc de Lucía (sección «Cambios 22 de diciembre») + decisiones de Agus del 22/12/2026. Todo en gallego (`/`) y castellano (`/es/`).
Guía visual: la de `2026-12-21-home-residencia-2027.md` y lo ya hecho en `src/components/HomePage.astro`.

## 1. Una sola página de formaciones anteriores
- URL: se mantiene `/residencia-ia-galicia/` y `/es/residencia-ia-galicia/`. Título: «Formaciones anteriores» / «Formacións anteriores».
- Rehacer `ResidenceArchivePage.astro` con el diseño nuevo de la home (no `editorial.css`).
- Contenido, de más reciente a más antigua:
  1. IA para datos sensibles · 28 de noviembre de 2026 · Anceu Coliving. Para asesorías, gestorías y departamentos de administración.
  2. IA y Productividad · 31 de octubre de 2026 · Anceu Coliving.
  3. Residencia IA · 4–7 de junio de 2026 · Anceu Coliving · 12 profesionales, plazas agotadas. Es el bloque principal: conserva hechos, los tres días del programa y el testimonio de Sara.
  4. Formación para AJE Ourense · 23 de abril de 2026. «Sesión práctica de IA aplicada para empresas y autónomos de AJE Ourense.» No añadir duración, asistentes, precio ni contenidos: no están confirmados.
- Eliminar el resto: alojamiento y logística, venta de talleres, precios, enlaces de Stripe.
- Fotos en este orden de aparición: 1 `que-pagas`, 2 `tareas-mierderas`, 3 «Residencia 2026», 4 «Laboratorio de innovación». La 3 y la 4 aún no están: siguen las provisionales `equipo` y `entorno-anceu`, con las 4 en un único array fácil de cambiar.
- Cierre: CTA a la Residencia IA 2027 (`/#residencia`, `/es/#residencia`).
- Schema: Event completado de la residencia de junio y BreadcrumbList.

## 2. Talleres de otoño fuera
- `/talleres-otono-2026/`, `/talleres/*` y sus versiones `/es/` redirigen (301) a la página de formaciones anteriores de su idioma. Borrar páginas, componentes y datos que queden sin uso, y sacarlos del sitemap y de `routes.ts`.
- Ninguna página ofrece como disponible un taller pasado: revisar FAQ, para-quen/para-quien, sobre-nos/sobre-nosotros, blog (índices y CTAs de los posts) y confirmacion-talleres. Los CTAs pasan a la Residencia IA 2027.
- `confirmacion-talleres` se mantiene (es la vuelta de Stripe); solo cambian sus enlaces.

## 3. Cabecera de las páginas interiores
- `Header.astro` con el estilo de la home: logo RURALGPT en Bebas, menú en píldora, idioma. Sin botón «Reservar».
- Menú: Residencia 2027 (`/#residencia`) · Formaciones anteriores · Para quién · Blog · FAQ · Quiénes somos. Usable en móvil y con teclado.

## 4. Portada
- Tarjeta «Anceu × Rural Hackers» → título «Anceu Coliving y Rural Hackers», texto «Rural GPT es un producto respaldado por Anceu Coliving y Rural Hackers.» El mismo texto sustituye a `teamSmall`.
- Equipo: Nacho con `/images/nacho.png`; añadir África (`/images/africa.jpg`, cargo y bio resumida de sobre-nosotros), Ana (`/images/ana.webp`, recorte cuadrado 400x400, también en sobre-nos/sobre-nosotros) y Lucía. Sin foto (hoy solo Lucía, hasta que mande la suya): iniciales.
  - Ana Lagun · Operaciones y logística · Rural Hackers — «Se encarga de la logística, las operaciones y la facilitación en Rural Hackers.»
  - Lucía Fernández Abuchdid · Comunicación · Rural GPT — «Lleva la comunicación de Rural GPT.»
  - Los cinco también en sobre-nos/sobre-nosotros.
- Iniciales y logo con `translate="no"`: el traductor del navegador convertía «NM» en «Nuevo Méjico».
- Mascotas: dato práctico y pregunta en FAQ (portada y página FAQ): puedes venir con tu mascota a la residencia. Sin condiciones. Foto petfriendly en `/images/residencia/mascotas-{480,800,1200}.webp`, alt «Perro tumbado en la hierba de Anceu» / «Can deitado na herba de Anceu».
- La reserva sigue siendo el `mailto:` actual: el enlace de Stripe no existe todavía. No tocar precios ni tramos.

## Reglas
- No decir «Semana Santa». No inventar datos. Sin emojis.
- TDD: actualizar los tests `node --test` existentes a este comportamiento. `npm test` y `npm run build` en verde.
