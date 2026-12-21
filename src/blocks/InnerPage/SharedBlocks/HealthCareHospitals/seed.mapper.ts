export type RawLocation = { label: string; link?: string }
export type RawPoint = {
  name: string
  date?: string
  description?: string
  subDescription?: string
  locations?: RawLocation[]
}
export type RawSection = {
  id?: number | string
  title: string
  points: RawPoint[]
}

export function mapSectionsToCategories(sections: RawSection[]) {
  return sections.map((sec) => ({
    category: sec.title,
    categoryParaGraph: '',
    places: (sec.points ?? []).map((pt) => ({
      name: pt.name,
      desc: [pt.description, pt.subDescription].filter(Boolean).join('\n\n'),
      locations: (pt.locations ?? []).map((loc) => ({
        name: loc.label,
        link: loc.link ?? '',
      })),
    })),
  }))
}