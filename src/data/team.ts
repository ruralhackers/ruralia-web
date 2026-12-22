export interface TeamMember {
  name: string;
  role: string;
  text: string;
  /** Photo under /images/; without it the card shows the initials. */
  photo?: string;
  initials?: string;
}

const team: Record<"gl" | "es", TeamMember[]> = {
  gl: [
    {
      name: "Nacho Márquez",
      role: "Cofundador de Rural Hackers",
      text: "Formador con moitos anos de experiencia e un traballo práctico intenso en IA. Explica desde a aplicación real e adapta cada sesión ao nivel de quen ten diante.",
      photo: "/images/nacho.png",
    },
    {
      name: "Agustín Jamardo",
      role: "Anceu Coliving · Rural Hackers",
      text: "Enxeñeiro de software especializado en back-end. Fundou Anceu Coliving en 2020, é cofundador de Rural Hackers e leva máis de doce anos traballando en remoto e construíndo ferramentas con IA.",
      photo: "/images/agus.png",
    },
    {
      name: "África Rodríguez",
      role: "Cofundadora de Rural Hackers · Facilitadora",
      text: "Activista da cultura colaborativa e xestora de Anceu Coliving. Cofundou o coworking Espacio Arroelo en Pontevedra e facilita proxectos europeos.",
      photo: "/images/africa.jpg",
    },
    {
      name: "Ana Lagun",
      role: "Operacións e loxística · Rural Hackers",
      text: "Encárgase da loxística, das operacións e da facilitación en Rural Hackers.",
      photo: "/images/ana.webp",
    },
    {
      name: "Lucía Fernández Abuchdid",
      role: "Comunicación · Rural GPT",
      text: "Licenciada en Ciencias da Comunicación, especializada en opinión pública e publicidade. Fundadora de A Rede: comunicación para proxectos culturais, entidades sociais e pequenas empresas do rural galego.",
      photo: "/images/lucia.webp",
    },
  ],
  es: [
    {
      name: "Nacho Márquez",
      role: "Cofundador de Rural Hackers",
      text: "Formador con muchos años de experiencia y un trabajo práctico intenso en IA. Explica desde la aplicación real y adapta cada sesión al nivel de quien tiene delante.",
      photo: "/images/nacho.png",
    },
    {
      name: "Agustín Jamardo",
      role: "Anceu Coliving · Rural Hackers",
      text: "Ingeniero de software especializado en back-end. Fundó Anceu Coliving en 2020, es cofundador de Rural Hackers y lleva más de doce años trabajando en remoto y construyendo herramientas con IA.",
      photo: "/images/agus.png",
    },
    {
      name: "África Rodríguez",
      role: "Cofundadora de Rural Hackers · Facilitadora",
      text: "Activista de la cultura colaborativa y gestora de Anceu Coliving. Cofundó el coworking Espacio Arroelo en Pontevedra y facilita proyectos europeos.",
      photo: "/images/africa.jpg",
    },
    {
      name: "Ana Lagun",
      role: "Operaciones y logística · Rural Hackers",
      text: "Se encarga de la logística, las operaciones y la facilitación en Rural Hackers.",
      photo: "/images/ana.webp",
    },
    {
      name: "Lucía Fernández Abuchdid",
      role: "Comunicación · Rural GPT",
      text: "Licenciada en Ciencias de la Comunicación, especializada en opinión pública y publicidad. Fundadora de A Rede: comunicación para proyectos culturales, entidades sociales y pequeñas empresas del rural gallego.",
      photo: "/images/lucia.webp",
    },
  ],
};

export function getTeam(locale: "gl" | "es"): TeamMember[] {
  return team[locale];
}
