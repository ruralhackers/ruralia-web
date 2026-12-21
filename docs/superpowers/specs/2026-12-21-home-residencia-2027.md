# Home: Residencia IA 2027

Fecha: 2026-12-21. Origen: doc de Lucía «Rural GPT · Cambios web Residencia IA 2027» + su email del 21/12 + decisiones de Agus.
Maqueta aprobada por Agus: `2026-12-21-home-residencia-2027-mockup.html` (mismo directorio). Es la referencia visual: estructura, tamaños, radios, colores. Sus `/_blob/...` son las fotos de la tabla de abajo.

## Alcance

- Rehacer `src/components/HomePage.astro` (gl en `/`, es en `/es/`) entero alrededor de la Residencia IA 2027.
- Solo la home. No tocar otras páginas ni `Header.astro`: la home usa `hideHeader` de `Base.astro` y pinta su propia navegación en píldora.
- Quitar de la home: bloques del taller del 28 de noviembre, el acróstico G-P-T, la lista de herramientas, la sección «Residencia IA · Junio 2026 — Agotada» (su dato pasa a cifra del hero).
- Nada numerado (sin 01/02/03 ni «segundo tramo»).
- No decir «Semana Santa» en ningún sitio: la residencia es del 1 al 4 de abril de 2027, que no es Semana Santa.
- SEO: actualizar title, meta description e imagen OG de la home (gl y es) con el titular nuevo. OG: `/images/talleres-otono-2026/entorno-anceu-og.webp`.
- Mantener lo que ya funciona en Base (popup de newsletter, cookies, hreflang/alternateUrl).

## Datos fijos

- Fechas: del jueves 1 al domingo 4 de abril de 2027 · 3 días, 3 noches · Anceu Coliving.
- 12 plazas.
- Precios, todos IVA incluido: 540 € hasta el 6 de enero de 2027; 650 € hasta el 15 de febrero; 770 € desde el 16 de febrero.
- Incluye formación, alojamiento y todas las comidas.
- Se factura a empresa.
- Enlace de inscripción (Stripe): AÚN NO EXISTE. Constante `RESIDENCE_STRIPE_URL = ""` en el componente. Si está vacía, los botones de reserva van a `mailto:hola@ruralgpt.gal?subject=Reserva%20Residencia%20IA%202027`.
- Instagram de Rural GPT: AÚN NO LO TENEMOS. Constante `INSTAGRAM_URL = ""`. Si está vacía, «Ver más resultados» va a la página de la residencia de junio (`/residencia-ia-galicia/` o `/es/residencia-ia-galicia/`).
- «Avísame del próximo» (talleres) abre la newsletter que ya existe (`NewsletterPopup.astro`, `/api/subscribe`). Mira cómo se abre el popup y reutilízalo; si no hay forma de abrirlo a mano, añade una mínima (p. ej. un evento o un `data-` que el popup escuche).

## Guía visual

- Tipos: Bebas Neue en titulares (ya se carga en Base), Inter 400/500/600 en texto.
- Paleta (Lucía): blanco #FFFFFF; negro tinta #141414 (texto, banner oscuro, pie, botón Reserva); verde bosque #1F4D3A (parte del titular, menú activo, tramo actual); verde niebla #E4EDE6 (etiquetas, borde de la foto circular, avatares); mostaza #C99A2E (CTA principal con texto negro, sufijos de cifras, palabras clave sobre oscuro; nunca texto pequeño sobre blanco); mostaza suave #F4E9CC (caja de datos prácticos); gris claro #F3F3F1 (fondos alternos y tarjetas); gris texto #6B6B66.
- Proporción: ~70 % blancos y grises, 15 % negro, 10 % verde, 5 % mostaza.
- Nav: logo «RURALGPT» en Bebas a la izquierda; menú centrado en píldora blanca con borde fino y sombra suave (Inicio · Residencia 2027 · Resultados · Equipo · Talleres · FAQ, anclas de la home), activo con fondo verde; a la derecha botón negro en píldora «Reserva ↗». Debe envolver bien en móvil. Incluye el cambio de idioma gl/es que hoy da el Header (mira cómo lo hace).
- Hero en dos columnas: titular ~90 px Bebas con la segunda mitad en verde; foto en círculo con borde verde claro y tres formas (rombo mostaza, círculo verde, píldora negra).
- Cifras bajo el hero: número Bebas con sufijo mostaza y línea gris debajo.
- Banner oscuro radio 26 px; tarjetas grises radio 22 px sin sombra; botones en píldora con ↗.
- Secciones alternan blanco y gris claro, ~70 px de margen vertical, ancho máx. 1200 px, pie negro con titular gigante.
- Móvil: titulares bajan (h1 ~58 px, h2 ~46 px), todo apila, nada se sale.
- Fotos con `<picture>`/srcset usando las variantes 480/800/1200 que existen.

| Uso | Fichero en `public/images/` |
|---|---|
| Hero (círculo) | `talleres-otono-2026/entorno-anceu*.webp` (robledal, comida en grupo) |
| Banner «Lo que sale de Anceu» | `talleres-otono-2026/sara-testimonial*.webp` |
| Banda «Por qué en una aldea» | `ruralia-1.jpg` (vista aérea; o el import de `src/assets/images/ruralia-1.jpg` con `astro:assets`) |
| Caja de datos prácticos | `talleres-otono-2026/comida-incluida*.webp` |
| Equipo | `talleres-otono-2026/equipo*.webp`, avatar de Agus `agus.png`; Nacho sin foto: círculo verde claro con «NM» |

## Textos (es, `/es/`)

**Hero**
- Etiqueta: Residencia IA · 1–4 abril 2027 · Anceu Coliving
- Titular: Aprende IA desde una aldea / y vuelve pensando con asistentes virtuales (la segunda parte en verde)
- Subtítulo: Unos días en Anceu, con el respaldo de Rural Hackers, para trabajar tus propios casos, compartirlos con otros profesionales y volver a casa con otra forma de organizar tu trabajo.
- Botón: Reserva con precio early bird · 540 €, IVA incluido ↗
- Texto pequeño: Formación, alojamiento y todas las comidas incluidas · 12 plazas
- Cifras: «12/12» plazas agotadas en junio de 2026 · «80→1'» imágenes al día, ahora en menos de un minuto · «540€» early bird, IVA incluido

**Lo que sale de Anceu** (id `resultados`)
- Banner: Lo que sale de **Anceu** (mostaza). Sara optimizaba 80 imágenes a mano cada día. En la primera Residencia Rural GPT construyó su propio ejecutable y ahora ese trabajo le lleva menos de un minuto. Botón: Ver más resultados ↗
- Tarjetas:
  - Sara · Residencia IA, junio 2026: «Optimizaba 80 imágenes a mano cada día; con el ejecutable que construí en la residencia, ahora me lleva menos de un minuto.»
  - Borja · Docente: Dedicaba mucho tiempo a la parte administrativa de su trabajo como docente. Consiguió automatizarla y lo que aprendió le permitió lanzar Educación 2.0, un proyecto de formación en IA para profes.
  - Iago · Gestoría: Montó un sistema de IA para su gestoría cumpliendo la ley de protección de datos (RGPD y LOPDGDD).
- Qué se construye:
  - Apps publicadas: Una página o una pequeña aplicación en internet, hecha por ti aunque no programes.
  - Herramientas conectadas: Trabajan con tu correo, tu calendario o tus hojas de cálculo y se encargan de lo repetitivo.
  - Tu perfil de contexto: Un documento que explica a cualquier asistente quién eres y cómo trabajas.

**Por qué en una aldea** (fondo gris)
- Titular: Todos los cursos de IA te prometen lo mismo, / pero casi ninguno te da tiempo
- Entradilla: Lo difícil es tener calma para probar la IA en tu trabajo, equivocarte, preguntar y que lo visto se asiente. Por eso la residencia la hacemos en una aldea gallega, lejos de las prisas y con mucho trabajo fuera de la pantalla.
- Tiempo para asimilar: Entre sesión y sesión hay espacio para aplicar lo visto a tus tareas reales y volver al grupo con dudas de verdad.
- Pensar con asistentes virtuales: Trabajamos cómo plantear un problema, qué le pides a la IA y qué decides tú, y buena parte se hace hablando, paseando y con papel.
- Una red que sigue después: Compartes casa, mesa y proyectos con profesionales de sectores distintos, y el grupo sigue activo cuando termina la residencia.
- Anceu × Rural Hackers: Un coliving en plena aldea pensado para trabajar y convivir, con el respaldo de Rural Hackers.
- Cierre: Formación de calidad, sin magia ni humo: lo que funciona hoy, aplicado a lo que haces tú.

**Residencia** (id `residencia`)
- Etiqueta: Residencia IA · 1–4 abril 2027
- Titular: El mismo programa, tres precios: / cuanto antes reserves, mejor
- Precios: [badge AHORA] Early bird · hasta el 6 de enero — 540 € — IVA incluido · Hasta el 15 de febrero — 650 € — IVA incluido · Desde el 16 de febrero — 770 € — IVA incluido. El tramo vigente se resalta (negro con badge «AHORA»); calcúlalo por fecha en build (las fechas de corte, en constantes).
- Texto: La residencia es exactamente la misma en los tres tramos; lo único que cambia es el momento en que reservas. Todos los paquetes incluyen la formación, el alojamiento en Anceu Coliving y todas las comidas.
- Datos prácticos: Cuándo: Del jueves 1 al domingo 4 de abril de 2027 · 3 días, 3 noches · Plazas: 12 · Dónde: Anceu Coliving · Incluye: Formación, alojamiento y todas las comidas
- Botón: Reserva tu plaza a 540 € ↗ (el precio del tramo vigente)

**Equipo** (id `equipo`, fondo gris)
- Titular: Formación de profesionales / que usan la IA cada día
- Entradilla: La IA cambia cada pocas semanas, así que revisamos el temario antes de cada edición y enseñamos lo que se usa en el momento de la formación.
- Nacho Márquez · Cofundador de Rural Hackers: Formador con muchos años de experiencia y un trabajo práctico intenso en IA. Explica desde la aplicación real y adapta cada sesión al nivel de quien tiene delante.
- Agustín Jamardo · Anceu Coliving · Rural Hackers: Ingeniero de software especializado en back-end. Fundó Anceu Coliving en 2020, es cofundador de Rural Hackers y lleva más de doce años trabajando en remoto y construyendo herramientas con IA.
- Pequeño: Rural GPT es una iniciativa de Rural Hackers y Anceu Coliving.

**Talleres y datos** (id `talleres`)
- Talleres de un día: Jornadas presenciales en Anceu sobre un tema concreto, con grupo reducido y comida incluida. Botón: Avísame del próximo ↗ · pequeño: Te avisamos por la newsletter de Rural GPT.
- Tus datos, protegidos: Si trabajas con información de clientes, te enseñamos a hacerlo cumpliendo el RGPD y la LOPDGDD, con herramientas con garantías de confidencialidad y modelos alojados en la UE, como Langdock.

**FAQ** (id `faq`, fondo gris; usa `<details>` o lo que ya use `FaqPage`; añade JSON-LD FAQPage si la home ya mete JSON-LD)
- ¿Necesito conocimientos técnicos? Las formaciones están pensadas para profesionales sin perfil técnico y partimos de tus tareas reales.
- ¿Qué tengo que llevar? Tu portátil y una lista de las tareas que más tiempo te quitan.
- ¿Qué incluye el precio? Todos los paquetes incluyen la formación, el alojamiento en Anceu Coliving y todas las comidas.
- ¿Puedo facturarlo a mi empresa? Sí. Te hacemos factura a nombre de tu empresa.
- ¿Qué pasa después? El grupo sigue activo para resolver dudas y mantener el contacto con el resto de participantes.

**Cierre** (pie negro)
- Titular: Del 1 al 4 de abril, la IA se aprende / en una aldea (mostaza)
- Texto: Unos días para salir del ruido, trabajar tus casos reales y volver con otra manera de pensar tu trabajo.
- Botón: Reserva con precio early bird · 540 €, IVA incluido ↗
- Pie: hola@ruralgpt.gal · Aviso legal · Privacidad (enlaces a las páginas legales que ya existen)

**SEO es**: title «Residencia IA 2027 en Anceu · 1–4 abril · Rural GPT»; description «Aprende IA desde una aldea: 3 días en Anceu Coliving con Rural Hackers para trabajar tus casos reales. Formación, alojamiento y comidas incluidas. Early bird 540 €, IVA incluido.»

## Textos (gl, `/`) — traducción de Lucía, ajustada

**Hero**
- Etiqueta: Residencia IA · 1–4 abril 2027 · Anceu Coliving
- Titular: Aprende IA desde unha aldea / e volve pensando con asistentes virtuais
- Subtítulo: Uns días en Anceu, co respaldo de Rural Hackers, para traballar os teus propios casos, compartilos con outros profesionais e volver á casa con outra forma de organizar o teu traballo.
- Botón: Reserva con prezo early bird · 540 €, IVE incluído ↗
- Texto pequeno: Formación, aloxamento e todas as comidas incluídas · 12 prazas
- Cifras: 12/12 prazas esgotadas en xuño de 2026 · 80→1' imaxes ao día, agora en menos dun minuto · 540€ early bird, IVE incluído

**O que sae de Anceu**
- Banner: O que sae de **Anceu**. Sara optimizaba 80 imaxes a man cada día. Na primeira Residencia Rural GPT construíu o seu propio executable e agora ese traballo lévaille menos dun minuto. Botón: Ver máis resultados ↗
- Sara · Residencia IA, xuño 2026: «Optimizaba 80 imaxes a man cada día; co executable que construín na residencia, agora lévame menos dun minuto.»
- Borja · Docente: Conseguiu automatizar a parte administrativa do seu traballo docente e o aprendido permitiulle lanzar Educación 2.0, un proxecto de formación en IA para profesorado.
- Iago · Xestoría: Montou un sistema de IA para a súa xestoría cumprindo a Lei de protección de datos (RXPD e LOPDGDD).
- Que se constrúe: Apps publicadas: unha páxina ou unha pequena aplicación en internet, feita por ti aínda que non programes. · Ferramentas conectadas: traballan co teu correo, o teu calendario ou as túas follas de cálculo e encárganse do repetitivo. · O teu perfil de contexto: un documento que explica a calquera asistente quen es e como traballas.

**Por que nunha aldea**
- Titular: Todos os cursos de IA prométenche o mesmo, / pero case ningún che dá tempo
- Entradilla: O difícil é ter calma para probar a IA no teu traballo, equivocarte, preguntar e que o visto se asente. Por iso a residencia facémola nunha aldea galega, lonxe das présas e con moito traballo fóra da pantalla.
- Tempo para asimilar: Entre sesión e sesión hai espazo para aplicar o visto ás túas tarefas reais e volver ao grupo con dúbidas de verdade.
- Pensar con asistentes virtuais: Traballamos como formular un problema, que lle pides á IA e que decides ti, e boa parte faise falando, paseando e con papel.
- Unha rede que segue despois: Compartes casa, mesa e proxectos con profesionais de sectores distintos, e o grupo segue activo cando remata a residencia.
- Anceu × Rural Hackers: Un coliving en plena aldea pensado para traballar e convivir, co respaldo de Rural Hackers.
- Peche: Formación de calidade, sen maxia nin fume: o que funciona hoxe, aplicado ao que fas ti.

**Residencia**
- Etiqueta: Residencia IA · 1–4 abril 2027
- Titular: O mesmo programa, tres prezos: / canto antes reserves, mellor
- Prezos: AGORA · Early bird · ata o 6 de xaneiro — 540 € — IVE incluído · Ata o 15 de febreiro — 650 € — IVE incluído · Desde o 16 de febreiro — 770 € — IVE incluído
- Texto: A residencia é exactamente a mesma nos tres tramos; o único que cambia é o momento no que reservas. Todos os paquetes inclúen a formación, o aloxamento en Anceu Coliving e todas as comidas.
- Datos prácticos: Cando: Do xoves 1 ao domingo 4 de abril de 2027 · 3 días, 3 noites · Prazas: 12 · Onde: Anceu Coliving · Inclúe: formación, aloxamento e todas as comidas
- Botón: Reserva a túa praza a 540 € ↗

**Equipo**
- Titular: Formación de profesionais / que usan a IA cada día
- Entradilla: A IA cambia cada poucas semanas, así que revisamos o temario antes de cada edición e ensinamos o que se usa no momento da formación.
- Nacho Márquez · Cofundador de Rural Hackers: Formador con moitos anos de experiencia e un traballo práctico intenso en IA. Explica desde a aplicación real e adapta cada sesión ao nivel de quen ten diante.
- Agustín Jamardo · Anceu Coliving · Rural Hackers: Enxeñeiro de software especializado en back-end. Fundou Anceu Coliving en 2020, é cofundador de Rural Hackers e leva máis de doce anos traballando en remoto e construíndo ferramentas con IA.
- Pequeno: Rural GPT é unha iniciativa de Rural Hackers e Anceu Coliving.

**Obradoiros e datos**
- Obradoiros dun día: Xornadas presenciais en Anceu sobre un tema concreto, con grupo reducido e comida incluída. Botón: Avísame do próximo ↗ · pequeno: Avisámoste pola newsletter de Rural GPT.
- Os teus datos, protexidos: Se traballas con información de clientes, ensinámosche a facelo cumprindo o RXPD e a LOPDGDD, con ferramentas con garantías de confidencialidade e modelos aloxados na UE, como Langdock.

**Preguntas frecuentes**
- Necesito coñecementos técnicos? As formacións están pensadas para profesionais sen perfil técnico e partimos das túas tarefas reais.
- Que teño que levar? O teu portátil e unha lista das tarefas que máis tempo che quitan.
- Que inclúe o prezo? Todos os paquetes inclúen a formación, o aloxamento en Anceu Coliving e todas as comidas.
- Podo facturalo á miña empresa? Si. Facémosche factura a nome da túa empresa.
- Que pasa despois? O grupo segue activo para resolver dúbidas e manter o contacto co resto de participantes.

**Peche**
- Titular: Do 1 ao 4 de abril, a IA apréndese / nunha aldea
- Texto: Uns días para saír do ruído, traballar os teus casos reais e volver con outra maneira de pensar o teu traballo.
- Botón: Reserva con prezo early bird · 540 €, IVE incluído ↗
- Pé: hola@ruralgpt.gal · Aviso legal · Privacidade

**SEO gl**: title «Residencia IA 2027 en Anceu · 1–4 abril · Rural GPT»; description «Aprende IA desde unha aldea: 3 días en Anceu Coliving con Rural Hackers para traballar os teus casos reais. Formación, aloxamento e comidas incluídas. Early bird 540 €, IVE incluído.»

## Hecho cuando

- `npm test` y `npm run build` pasan.
- `home-page.test.mjs` reescrito para la home nueva (gl y es usan el componente; no aparece «Semana Santa» ni «G-P-T»; aparecen 540/650/770, «1–4 abril»/«1 al 4 de abril», Borja, Iago; constantes `RESIDENCE_STRIPE_URL` e `INSTAGRAM_URL` con sus fallbacks).
- Vista en el navegador con `npm run dev` en `/` y `/es/`, a 1440 px y a 390 px: nada se sale ni se solapa.
