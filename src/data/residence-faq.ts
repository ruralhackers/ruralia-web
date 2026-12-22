export type FaqEntry = [question: string, answer: string];

const residenceFaq: Record<"gl" | "es", FaqEntry[]> = {
  gl: [
    ["Necesito coñecementos técnicos?", "As formacións están pensadas para profesionais sen perfil técnico e partimos das túas tarefas reais."],
    ["Que teño que levar?", "O teu portátil e unha lista das tarefas que máis tempo che quitan."],
    ["Que inclúe o prezo?", "Todos os paquetes inclúen a formación, o aloxamento en Anceu Coliving e todas as comidas."],
    ["Podo ir coa miña mascota?", "Si. Podes vir coa túa mascota á residencia."],
    ["Podo facturalo á miña empresa?", "Si. Facémosche factura a nome da túa empresa."],
    ["Que pasa despois?", "O grupo segue activo para resolver dúbidas e manter o contacto co resto de participantes."],
  ],
  es: [
    ["¿Necesito conocimientos técnicos?", "Las formaciones están pensadas para profesionales sin perfil técnico y partimos de tus tareas reales."],
    ["¿Qué tengo que llevar?", "Tu portátil y una lista de las tareas que más tiempo te quitan."],
    ["¿Qué incluye el precio?", "Todos los paquetes incluyen la formación, el alojamiento en Anceu Coliving y todas las comidas."],
    ["¿Puedo ir con mi mascota?", "Sí. Puedes venir con tu mascota a la residencia."],
    ["¿Puedo facturarlo a mi empresa?", "Sí. Te hacemos factura a nombre de tu empresa."],
    ["¿Qué pasa después?", "El grupo sigue activo para resolver dudas y mantener el contacto con el resto de participantes."],
  ],
};

/** Extra question for the FAQ page only. */
export const clientDataFaq: Record<"gl" | "es", FaqEntry> = {
  gl: [
    "Podo usar ChatGPT con datos da miña clientela?",
    "Depende da ferramenta e de como a uses. Se traballas con información de clientes, ensinámosche a facelo cumprindo o RXPD e a LOPDGDD, con ferramentas con garantías de confidencialidade e modelos aloxados na UE, como Langdock.",
  ],
  es: [
    "¿Puedo usar ChatGPT con datos de mi clientela?",
    "Depende de la herramienta y de cómo la uses. Si trabajas con información de clientes, te enseñamos a hacerlo cumpliendo el RGPD y la LOPDGDD, con herramientas con garantías de confidencialidad y modelos alojados en la UE, como Langdock.",
  ],
};

export function getResidenceFaq(locale: "gl" | "es"): FaqEntry[] {
  return residenceFaq[locale];
}
