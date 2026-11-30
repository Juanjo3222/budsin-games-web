// Huevos de Pascua del buscador: juegos que NO salen en la biblioteca y solo aparecen si se escribe EXACTAMENTE su palabra clave
// (sin importar mayúsculas, espacios ni signos: «GTA VI», «gta-6», «gta6»…). Con «gta» a secas siguen saliendo solo los GTA normales.
export const EASTER_EGGS = [
  {
    id: "gta-vi.html",
    name: "gta vi gta 6",
    title: "GTA VI",
    href: "gta-vi.html",
    cover: "portadas/gta-vi.svg",
    type: "action",
    category: { es: "Acción", en: "Action", pt: "Ação" },
    label: { es: "🥚 Easter egg", en: "🥚 Easter egg", pt: "🥚 Easter egg" },
    desc: {
      es: "Lo encontraste. Mucha carga, muchos videos y ni una sola partida.",
      en: "You found it. Lots of loading, lots of videos and not a single match.",
      pt: "Você encontrou. Muito carregamento, muitos vídeos e nenhuma partida.",
    },
    pro: false,
    proRelease: null,
    isNew: false,
    keywords: ["gtavi", "gta6", "gtasix", "grandtheftautovi", "grandtheftauto6", "grandtheftgta", "grandtheftgtavi", "grandtheftgta6"],
  },
];

/** Huevos que corresponden a lo que se escribió en el buscador (coincidencia exacta tras normalizar). */
export function eggsFor(query) {
  const k = String(query || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  return k ? EASTER_EGGS.filter((e) => e.keywords.indexOf(k) !== -1) : [];
}
