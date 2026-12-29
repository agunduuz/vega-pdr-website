export interface ServiceSummary {
  slug: string;
  title: string;
}

/** Hizmet detayındaki "Diğer hizmetler" listesi. İçerik content/services altında. */
export const SERVICES_DETAILS: Record<string, ServiceSummary> = {
  "boyasiz-gocuk-duzeltme": {
    slug: "boyasiz-gocuk-duzeltme",
    title: "Boyasız Göçük Düzeltme",
  },
  "lokal-boya": {
    slug: "lokal-boya",
    title: "Lokal Boya ve Rötuş",
  },
  "dolu-hasari": {
    slug: "dolu-hasari",
    title: "Dolu Hasarı Onarımı",
  },
  "kaporta-boya-onarim": {
    slug: "kaporta-boya-onarim",
    title: "Kaporta & Boya Onarımı",
  },
};

export function getAllServiceSlugs(): string[] {
  return Object.keys(SERVICES_DETAILS);
}
